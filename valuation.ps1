# valuation.ps1 - Motor de valuation da Holding Paulo Passos
# Le premissas.json -> calcula DCF conservador, Bazin, Graham, Diagrama do Cerrado -> grava carteira_dados.json
# Uso: powershell -ExecutionPolicy Bypass -File valuation.ps1
# Salvo em UTF-8 COM BOM (exigido pelo PowerShell 5.1 para ler acentos).
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$inv = [Globalization.CultureInfo]::InvariantCulture
function U([string]$s) { [regex]::Unescape($s) }
function Rnd([double]$v, [int]$d = 2) { [math]::Round($v, $d) }
function ReadJson($p) { [IO.File]::ReadAllText($p, [Text.Encoding]::UTF8) | ConvertFrom-Json }
function Brl([double]$v) { 'R$ ' + $v.ToString('N2', [Globalization.CultureInfo]'pt-BR') }

$P = ReadJson (Join-Path $root 'premissas.json')
$outPath = Join-Path $root 'carteira_dados.json'
$old = $null; if (Test-Path $outPath) { try { $old = ReadJson $outPath } catch { $old = $null } }

$KE_MIN = 0.13; $G_MAX = 0.04; $MS = 0.20
$fx = [double]$P.fx
$ativos = New-Object System.Collections.ArrayList
$tabela = New-Object System.Collections.ArrayList

$CRIT_A = @('ROE 5a > 15%', 'Margem liquida > 10%', 'Divida controlada', 'Lucro estavel/crescente 5a', 'Lucro positivo 10a',
  'Dividendos 10a', 'DY medio >= 5%', '> 20 anos de mercado', 'Lider/vice-lider', 'Moat claro', 'Governanca (NM/N2/tag 80%)',
  'Sem controle estatal', 'Liquidez > R$ 10 mi/dia', 'Setor perene', 'Gestao sem escandalos', 'P/L < 15 e P/VP < 2 (auto)', 'Preco <= DCF x 0,80 (auto)')
$CRIT_F = @('> 5 anos', 'PL > R$ 1 bi', 'Liquidez > R$ 1 mi/dia', 'Gestora de 1a linha', 'Vacancia < 10%', '> 5 imoveis',
  'Inquilino <= 25% receita', 'Atipicos / WALT > 5a', 'Imoveis AAA/A', 'Recorrente cobre 100% (auto)', 'Taxa adm <= 1%', 'Sem alavancagem / CRIs ok', 'P/VP <= 1,00 (auto)')

function DcfAcao($a) {
  $ke = [math]::Max([double]$a.ke, $KE_MIN); $g = [math]::Min([double]$a.g, $G_MAX); $gi = [double]$a.gIni; $roe = [double]$a.roe
  if ($gi -ge $roe) { throw "$($a.ticker): gIni >= ROE (reinvestimento > 100%)" }
  $lpa = [double]$a.lpa; $pv = 0.0; $fluxos = @()
  for ($t = 1; $t -le 10; $t++) {
    $gt = if ($t -le 5) { $gi } else { $gi + ($g - $gi) * ($t - 5) / 5 }
    $lpa = $lpa * (1 + $gt)
    $fcfe = [math]::Max(0.0, $lpa * (1 - $gt / $roe))
    $pv += $fcfe / [math]::Pow(1 + $ke, $t); $fluxos += (Rnd $fcfe 3)
  }
  $fcfe11 = $lpa * (1 + $g) * (1 - $g / $roe)
  $tv = $fcfe11 / ($ke - $g); $pvTv = $tv / [math]::Pow(1 + $ke, 10)
  [pscustomobject]@{ justo = $pv + $pvTv; pvFluxos = $pv; pvTerminal = $pvTv; ke = $ke; g = $g; fluxos = $fluxos }
}

# ---------------- ACOES ----------------
foreach ($a in $P.acoes) {
  if ($a.cerrado.Length -ne 15) { throw "$($a.ticker): campo cerrado precisa de 15 digitos" }
  $d = DcfAcao $a; $preco = [double]$a.preco
  $yA = if ($a.perfil -eq 'ciclica') { [double]$P.settings.bazinCic } else { [double]$P.settings.bazinPer }
  $bazin = [double]$a.dpa / ($yA / 100)
  $graham = [math]::Sqrt(22.5 * [double]$a.lpa * [double]$a.vpa)
  $maxC = $d.justo * (1 - $MS)
  $teto = [math]::Min($bazin, $maxC)
  $pl = $preco / [double]$a.lpa; $pvp = $preco / [double]$a.vpa
  $c16 = ($pl -lt 15 -and $pvp -lt 2); $c17 = ($preco -le $maxC)
  $bits = @($a.cerrado.ToCharArray() | ForEach-Object { $_ -eq '1' }) + @($c16, $c17)
  $pts = @($bits | Where-Object { $_ }).Count
  $nota = Rnd ($pts / 17 * 10) 1
  $margem = ($d.justo - $preco) / $d.justo
  $motivos = @()
  if ($nota -lt 7) { $motivos += (U 'nota abaixo de 7') }
  if ($preco -gt $bazin) { $motivos += ((U 'acima do teto Bazin ') + (Brl $bazin)) }
  if (-not $c17) { $motivos += ((U 'sem margem de segurança de 20% no DCF (máx. ') + (Brl $maxC) + ')') }
  $ver = if (-not $motivos.Count) { 'COMPRAR' } elseif ($nota -ge 7) { 'MANTER' } else { (U 'MANTER — OBSERVAÇÃO') }
  $crit = @(); for ($i = 0; $i -lt 17; $i++) { $crit += [ordered]@{ c = $CRIT_A[$i]; ok = [bool]$bits[$i] } }
  $obj = [ordered]@{
    id = $a.ticker; ticker = $a.ticker; nome = $a.nome; classe = 'acoes'; setor = $a.setor; perfil = $a.perfil; moeda = 'BRL'
    qtd = $a.qtd; pm = $a.pm; preco = $preco; nota = $nota; notaMax = 10; teto = (Rnd $teto); justo = (Rnd $d.justo); graham = (Rnd $graham)
    bazin = (Rnd $bazin); d12 = $a.dpa; dy = (Rnd ($a.dpa / $preco * 100) 1); pvpAuto = (Rnd $pvp); fisher = $a.fisher; roic = $a.roic; evebit = $a.evebit
    status = $(if ($a.status) { $a.status } else { (U 'Saudável') })
    val = [ordered]@{
      metodo = 'DCF FCFE 10a + perpetuidade; FCFE = LPA x (1 - g/ROE)'
      premissas = [ordered]@{ ke = $d.ke; gIni = $a.gIni; g = $d.g; roe = $a.roe; lpa = $a.lpa; vpa = $a.vpa; dpa = $a.dpa; yBazin = $yA }
      dcf = (Rnd $d.justo); pvFluxos = (Rnd $d.pvFluxos); pvTerminal = (Rnd $d.pvTerminal); pesoTerminal = (Rnd ($d.pvTerminal / $d.justo * 100) 0); fluxos = $d.fluxos
      precoMaxCompra = (Rnd $maxC); margem = (Rnd ($margem * 100) 1); pl = (Rnd $pl 1); pvp = (Rnd $pvp); bazin = (Rnd $bazin); graham = (Rnd $graham)
      margemGraham = (Rnd (($graham - $preco) / $graham * 100) 1); criterios = $crit; pontos = $pts; motivos = $motivos
      tese = $a.tese; catalisadores = $a.catalisadores; riscos = $a.riscos; veredito = $ver
    }
  }
  [void]$ativos.Add($obj)
  [void]$tabela.Add([pscustomobject]@{ t = $a.ticker; preco = $preco; dcf = $d.justo; bazin = $bazin; graham = $graham; teto = $teto; nota = $nota; ver = $ver })
}

# ---------------- FIIs ----------------
foreach ($f in $P.fiis) {
  if ($f.cerrado.Length -ne 11) { throw "$($f.ticker): campo cerrado precisa de 11 digitos" }
  $ke = [math]::Max([double]$f.ke, $KE_MIN); $g = [math]::Min([double]$f.g, $G_MAX); $preco = [double]$f.preco
  $recA = [double]$f.rec * 12
  $justo = $recA * (1 + $g) / ($ke - $g); $maxC = $justo * (1 - $MS)
  $pvp = $preco / [double]$f.vp; $cob = [double]$f.rec / [double]$f.pago
  $c10 = ($cob -ge 1); $c13 = ($pvp -le 1.0)
  $m = $f.cerrado.ToCharArray() | ForEach-Object { $_ -eq '1' }
  $bits = @($m[0..8]) + @($c10) + @($m[9], $m[10]) + @($c13)
  $nota = @($bits | Where-Object { $_ }).Count
  $motivos = @()
  if ($nota -lt 9) { $motivos += (U 'nota abaixo de 9/13') }
  if ($pvp -gt 1.05) { $motivos += ('P/VP ' + (Rnd $pvp) + ' > 1,05') }
  if (-not $c10) { $motivos += ((U 'dividendo não coberto pelo recorrente (') + (Rnd ($cob * 100) 0) + '%)') }
  if ($preco -gt $maxC) { $motivos += ((U 'sem margem de segurança de 20% (máx. ') + (Brl $maxC) + ')') }
  if ([double]$f.vacancia -ge 15) { $motivos += ((U 'vacância alta (') + $f.vacancia + '%)') }
  $ver = if (-not $motivos.Count) { 'COMPRAR' } elseif ($nota -ge 9) { 'MANTER' } else { (U 'MANTER — OBSERVAÇÃO') }
  $crit = @(); for ($i = 0; $i -lt 13; $i++) { $crit += [ordered]@{ c = $CRIT_F[$i]; ok = [bool]$bits[$i] } }
  $obj = [ordered]@{
    id = $f.ticker; ticker = $f.ticker; nome = $f.nome; classe = 'fiis'; setor = $f.setor; tipoF = $f.tipo; moeda = 'BRL'
    qtd = $f.qtd; pm = $f.pm; preco = $preco; nota = $nota; notaMax = 13; teto = (Rnd $maxC); justo = (Rnd $justo)
    vp = $f.vp; rec = $f.rec; naoRec = $f.naoRec; rendPago = $f.pago; pvp = (Rnd $pvp); status = $(if ($f.status) { $f.status } else { (U 'Saudável') })
    val = [ordered]@{
      metodo = 'Gordon sobre o rendimento recorrente: Rec x 12 x (1+g) / (Ke - g)'
      premissas = [ordered]@{ ke = $ke; g = $g; recMensal = $f.rec; naoRecMensal = $f.naoRec; pagoMensal = $f.pago; vp = $f.vp }
      dcf = (Rnd $justo); precoMaxCompra = (Rnd $maxC); margem = (Rnd (($justo - $preco) / $justo * 100) 1)
      dyRec = (Rnd ($recA / $preco * 100) 1); dyPago = (Rnd ([double]$f.pago * 12 / $preco * 100) 1); pvp = (Rnd $pvp); pffo = (Rnd ($preco / $recA) 1)
      cobertura = (Rnd ($cob * 100) 0); vacancia = $f.vacancia; liquidezMi = $f.liquidezMi; cri = $f.cri
      criterios = $crit; pontos = $nota; motivos = $motivos
      tese = $f.tese; catalisadores = $f.catalisadores; riscos = $f.riscos; veredito = $ver
    }
  }
  [void]$ativos.Add($obj)
  [void]$tabela.Add([pscustomobject]@{ t = $f.ticker; preco = $preco; dcf = $justo; bazin = $null; graham = $null; teto = $maxC; nota = $nota; ver = $ver })
}

# ---------------- RF, ETFs, BTC, Caixa ----------------
foreach ($o in $P.outros) {
  $id = if ($o.id) { $o.id } else { $o.ticker }
  $moeda = if ($o.moeda) { $o.moeda } else { 'BRL' }
  [void]$ativos.Add([ordered]@{
    id = $id; ticker = $o.ticker; classe = $o.classe; setor = [string][char]0x2014; moeda = $moeda; qtd = $o.qtd
    pm = (Rnd ($o.investido / $o.qtd) 4); preco = (Rnd ($o.saldo / $o.qtd) 4); nota = $null; notaMax = 10; teto = $null; status = (U 'Saudável')
    nota1 = $false; val = [ordered]@{ info = $o.info; investido = $o.investido; saldo = $o.saldo; veredito = $o.veredito }
  })
}

# ---------------- Resumo de alocacao ----------------
$tot = 0.0; $porClasse = @{}; $porSetor = @{}
foreach ($a in $ativos) {
  $v = [double]$a.qtd * [double]$a.preco * ($(if ($a.moeda -eq 'USD') { $fx } else { 1 }))
  $tot += $v; $porClasse[$a.classe] = [double]$porClasse[$a.classe] + $v
  if ($a.setor -and $a.setor -ne [string][char]0x2014) { $porSetor[$a.setor] = [double]$porSetor[$a.setor] + $v }
}
$cls = @(); foreach ($c in $P.classes) {
  $v = [double]$porClasse[$c.id]; $pct = $v / $tot * 100
  $st = if ($pct -lt $c.min) { 'abaixo' } elseif ($pct -gt $c.max) { 'acima' } else { 'dentro' }
  $cls += [ordered]@{ id = $c.id; nome = $c.nome; valor = (Rnd $v); pct = (Rnd $pct 1); meta = $c.meta; st = $st }
}
$sets = @(); foreach ($k in ($porSetor.Keys | Sort-Object { - $porSetor[$_] })) {
  $sets += [ordered]@{ setor = $k; valor = (Rnd $porSetor[$k]); pct = (Rnd ($porSetor[$k] / $tot * 100) 1) }
}
$stCl = @{}; foreach ($c in $cls) { $stCl[$c.id] = $c.st }
foreach ($a in $ativos) { if ($a.val -and $a.val.veredito -eq 'COMPRAR' -and $stCl[$a.classe] -eq 'acima') { $a.val['obs'] = 'Eleg' + [char]0xED + 'vel pelos fundamentos, mas a classe est' + [char]0xE1 + ' acima da banda: sem aporte at' + [char]0xE9 + ' a classe voltar para a banda.' } }
$taxa = [double]$P.politicaRF.ipcaLongoAtual
$regraRF = ($P.politicaRF.faixas | Where-Object { $taxa -ge $_.min } | Select-Object -First 1).acao

$dados = [ordered]@{
  versao = (Get-Date).ToString('yyyy-MM-ddTHH:mm:ss'); dataBase = $P.data; aviso = $P.aviso
  fx = $fx; fonteFx = $P.fonteFx; classes = $P.classes; settings = $P.settings
  politicaRF = [ordered]@{ ipcaLongoAtual = $taxa; regraAtual = $regraRF; fonteTaxa = $P.politicaRF.fonteTaxa }
  contas = $P.contas; aReceber = $P.aReceber
  resumo = [ordered]@{ total = (Rnd $tot); totalUSD = $P.contas.offshore.totalUSD; classes = $cls; setores = $sets }
  ativos = $ativos
  alertas = @(if ($old -and $old.alertas) { $old.alertas | Where-Object { $_.titulo } })
  eventos = @(if ($old -and $old.eventos) { $old.eventos | Where-Object { $_.ticker -and $_.data } })
  boletim = $(if ($old -and $old.boletim) { $old.boletim } else { $null })
}
$json = $dados | ConvertTo-Json -Depth 12
[IO.File]::WriteAllText($outPath, $json, (New-Object Text.UTF8Encoding $false))

# ---------------- Saida no console ----------------
'Patrimonio total: ' + (Brl $tot) + '  (USD/BRL ' + $fx + ')'
$cls | ForEach-Object { '{0,-18} {1,6}%  meta {2,3}%  {3}' -f $_.nome, $_.pct, $_.meta, $_.st }
''
$tabela | ForEach-Object {
  '{0,-7} preco {1,8:N2} | DCF {2,8:N2} | Bazin {3,8} | Graham {4,8} | teto {5,8:N2} | nota {6,4} | {7}' -f $_.t, $_.preco, $_.dcf,
  $(if ($_.bazin) { '{0:N2}' -f $_.bazin } else { '-' }), $(if ($_.graham) { '{0:N2}' -f $_.graham } else { '-' }), $_.teto, $_.nota, $_.ver
}
'Gerado: ' + $outPath
