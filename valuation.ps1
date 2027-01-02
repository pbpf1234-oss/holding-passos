# valuation.ps1 - Motor de valuation da Holding Paulo Passos
# Le premissas.json -> calcula DCF conservador, Bazin, Graham, Diagrama do Cerrado -> grava carteira_dados.json
# Uso: powershell -ExecutionPolicy Bypass -File valuation.ps1
# Salvo em UTF-8 COM BOM (exigido pelo PowerShell 5.1 para ler acentos).
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$inv = [Globalization.CultureInfo]::InvariantCulture
function U([string]$s) { [regex]::Unescape($s) }
function Rnd([double]$v, [int]$d = 2) { [math]::Round($v, $d, [MidpointRounding]::AwayFromZero) }  # arredondamento UNICO (nunca banker's)
function ReadJson($p) { [IO.File]::ReadAllText($p, [Text.Encoding]::UTF8) | ConvertFrom-Json }
function Brl([double]$v) { 'R$ ' + (Rnd $v 2).ToString('N2', [Globalization.CultureInfo]'pt-BR') }  # texto sempre do valor ja arredondado

$P = ReadJson (Join-Path $root 'premissas.json')
$outPath = Join-Path $root 'carteira_dados.json'
$old = $null; if (Test-Path $outPath) { try { $old = ReadJson $outPath } catch { $old = $null }
  if ($null -eq $old -or $old -isnot [pscustomobject] -or -not ($old.PSObject.Properties.Name -contains 'ativos') -or -not ($old.ativos -is [System.Array]) -or @($old.ativos).Count -eq 0) { Write-Host "ERRO: carteira_dados.json existente esta ilegivel, vazio ou sem a lista de ativos (alertas, boletim, analises e ideias seriam perdidos). Restaure o arquivo (git checkout -- carteira_dados.json) e rode de novo."; exit 1 } }

$KE_MIN = 0.13; $G_MAX = 0.04; $MS = 0.20   # $MS = piso de 20% (FIIs e acoes sem nota Buffett)
$fx = [double]$P.fx
function Clamp([double]$v, [double]$lo, [double]$hi) { [math]::Max($lo, [math]::Min($hi, $v)) }
# Margem de seguranca DINAMICA do DCF (acoes): 10% nota Buffett >= 8,5 E moat Forte; 15% nota 7,0-8,4 (moat nao Fraco); 25% ciclica; 20% demais (sem moat / nota < 7)
function Marg($a) {
  if ($null -eq $a.notaBuffett) { return 0.20 }
  $nb = [double]$a.notaBuffett; $moat = [string]$a.moatClasse
  if ($a.perfil -eq 'ciclica') { return 0.25 }
  if ($nb -ge 8.5 -and $moat -eq 'Forte') { return 0.10 }
  if ($nb -ge 7.0 -and $moat -ne 'Fraco') { return 0.15 }
  return 0.20
}
$ativos = New-Object System.Collections.ArrayList
$tabela = New-Object System.Collections.ArrayList

$CRIT_A = @('ROE 5a > 15%', 'Margem liquida > 10%', 'Divida controlada', 'Lucro estavel/crescente 5a', 'Lucro positivo 10a',
  'Dividendos 10a', 'DY medio >= 5%', '> 20 anos de mercado', 'Lider/vice-lider', 'Moat claro', 'Governanca (NM/N2/tag 80%)',
  'Sem controle estatal', 'Liquidez > R$ 10 mi/dia', 'Setor perene', 'Gestao sem escandalos', 'P/L < 15 e P/VP < 2 (auto)', 'Preco <= DCF x 0,80 (auto)')
$CRIT_F = @('> 5 anos', 'PL > R$ 1 bi', 'Liquidez > R$ 1 mi/dia', 'Gestora de 1a linha', 'Vacancia < 10%', '> 5 imoveis',
  'Inquilino <= 25% receita', 'Atipicos / WALT > 5a', 'Imoveis AAA/A', 'Recorrente cobre 100% (auto)', 'Taxa adm <= 1%', 'Sem alavancagem / CRIs ok', 'P/VP <= 1,00 (auto)')

function DcfAcao($a) {
  $ke = [double]$a.ke; $g = [double]$a.g
  if ($ke -lt $KE_MIN -or $ke -gt 0.15) { throw "$($a.ticker): ke $ke fora de 0,13-0,15" }
  if ($g -gt $G_MAX) { throw "$($a.ticker): g $g acima de 0,04" }
  $gi = [double]$a.gIni; $roe = [double]$a.lpa / [double]$a.vpa   # ROE 12m = LPA / VPA (o ROE medio 5a e outro campo: roe5a)
  if ($gi -ge $roe) { throw "$($a.ticker): gIni >= ROE 12m (reinvestimento > 100%)" }
  if ($g -ge $roe) { throw "$($a.ticker): g >= ROE 12m (valor terminal negativo)" }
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
  if ($null -eq $a.roe5a) { throw "$($a.ticker): falta roe5a (ROE medio 5 anos, fracao)" }
  if ($a.PSObject.Properties.Name -contains 'roe') { throw "$($a.ticker): campo ambiguo 'roe' - use roe5a (o ROE 12m e calculado = LPA/VPA)" }
  $d = DcfAcao $a; $preco = [double]$a.preco
  $yA = if ($a.perfil -eq 'ciclica') { [double]$P.settings.bazinCic } else { [double]$P.settings.bazinPer }
  $bazin = [double]$a.dpa / ($yA / 100)
  $graham = [math]::Sqrt(22.5 * [double]$a.lpa * [double]$a.vpa)
  $ms = Marg $a
  $maxC = (Rnd $d.justo 2) * (1 - $ms)  # preco maximo = DCF EXIBIDO x (1 - margem exigida dinamica) (reproduzivel na tela)
  $teto = [math]::Min($bazin, $maxC)
  $pl = $preco / [double]$a.lpa; $pvp = $preco / [double]$a.vpa
  $c16 = ($pl -lt 15 -and $pvp -lt 2); $c17 = ($preco -le $maxC)
  $bits = @($a.cerrado.ToCharArray() | ForEach-Object { $_ -eq '1' }) + @($c16, $c17)
  $bits[0] = ([double]$a.roe5a -gt 0.15)   # criterio 1 (ROE 5a > 15%) e AUTOMATICO a partir de roe5a
  $pts = @($bits | Where-Object { $_ }).Count
  $nota = Rnd ($pts / 17 * 10) 1
  $margem = ($d.justo - $preco) / $d.justo
  $motivos = @()
  if ($nota -lt 7) { $motivos += (U 'nota abaixo de 7') }
  if ($preco -gt $bazin) { $motivos += ((U 'acima do teto Bazin ') + (Brl $bazin)) }
  if (-not $c17) { $motivos += ((U 'sem margem de segurança de ') + (Rnd ($ms * 100) 0) + (U '% no DCF (máx. ') + (Brl $maxC) + ')') }
  if ($a.status -and $a.status -ne (U 'Saudável')) { $motivos += ('status: ' + $a.status + (U ' (sem aporte até revisão)')) }
  if ($a.vetoAdvogado) { $motivos += ('ponto de aten'+[char]0xE7+[char]0xE3+'o do Advogado do Diabo (calibra o peso, n'+[char]0xE3+'o bloqueia): ' + $a.vetoAdvogado) }
  $ver = if (-not $motivos.Count) { 'COMPRAR' } elseif ($nota -ge 7) { 'MANTER' } else { (U 'MANTER — OBSERVAÇÃO') }
  $crit = @(); for ($i = 0; $i -lt 17; $i++) { $crit += [ordered]@{ c = $CRIT_A[$i]; ok = [bool]$bits[$i] } }
  # Nota Final = 0,30 Buffett + 0,25 Cerrado(0-10) + 0,20 Valuation(DCF/Graham) + 0,15 Bazin recorrente + 0,10 Formula Magica
  $mDcf = $margem * 100; $mGr = ($graham - $preco) / $graham * 100; $mBz = ($bazin / $preco - 1) * 100
  $sVal = Rnd (Clamp (5 + (($mDcf + $mGr) / 2) / 5) 0 10) 2; $sBz = Rnd (Clamp (5 + $mBz / 5) 0 10) 2
  $sMag = if ($null -ne $a.magicaScore) { [double]$a.magicaScore } else { 5.0 }
  $nBuf = if ($null -ne $a.notaBuffett) { [double]$a.notaBuffett } else { $nota }
  $notaFinal = Rnd (0.30 * $nBuf + 0.25 * $nota + 0.20 * $sVal + 0.15 * $sBz + 0.10 * $sMag) 2
  $buf = [ordered]@{ nota = $a.notaBuffett; moat = $a.moatClasse; pilares = $a.buffett; subsetor = $a.subsetor; recomendacaoQualitativa = $a.recomendacaoQual; porque = $a.porqueQual }
  $obj = [ordered]@{
    id = $a.ticker; ticker = $a.ticker; nome = $a.nome; classe = 'acoes'; setor = $a.setor; perfil = $a.perfil; moeda = 'BRL'
    qtd = $a.qtd; pm = $a.pm; preco = $preco; nota = $nota; notaMax = 10; teto = (Rnd $teto); justo = (Rnd $d.justo); graham = (Rnd $graham)
    bazin = (Rnd $bazin); d12 = $a.dpa; dy = (Rnd ($a.dpa / $preco * 100) 1); pvp = (Rnd $pvp); fisher = $a.fisher; roic = $a.roic; evebit = $a.evebit
    status = $(if ($a.status) { $a.status } else { (U 'Saudável') })
    val = [ordered]@{
      metodo = 'DCF FCFE 10a + perpetuidade; FCFE = LPA x (1 - g/ROE)'
      premissas = [ordered]@{ ke = $d.ke; gIni = $a.gIni; g = $d.g; roe12m = (Rnd ([double]$a.lpa / [double]$a.vpa) 4); roe5a = $a.roe5a; lpa = $a.lpa; vpa = $a.vpa; dpa = $a.dpa; yBazin = $yA }
      dcf = (Rnd $d.justo); pvFluxos = (Rnd $d.pvFluxos); pvTerminal = (Rnd $d.pvTerminal); pesoTerminal = (Rnd ($d.pvTerminal / $d.justo * 100) 0); fluxos = $d.fluxos
      alertaDados = $a.alertaDados; naoConfirmado = [bool]$a.naoConfirmado; fontes = $a.fontes
      margemExigida = (Rnd ($ms * 100) 0); buffett = $buf; scoreVal = $sVal; scoreBazin = $sBz; scoreMagica = (Rnd $sMag 2); notaFinal = $notaFinal
      precoMaxCompra = (Rnd $maxC); teto = (Rnd $teto); dy = (Rnd ($a.dpa / $preco * 100) 1); margem = (Rnd ($margem * 100) 1); pl = (Rnd $pl 1); pvp = (Rnd $pvp); bazin = (Rnd $bazin); graham = (Rnd $graham)
      margemGraham = (Rnd (($graham - $preco) / $graham * 100) 1); criterios = $crit; pontos = $pts; motivos = $motivos
      margemBazin = $(if ($bazin -gt 0) { Rnd $mBz 1 } else { $null }); dcfValido = [bool]($d.justo -ge 0.10 * $preco)   # pagina da acao: diferenca Bazin x preco e DCF com sentido (DCF >= 10% do preco; abaixo disso o lucro-base esta esmagado e o DCF vira artefato, ex. KLBN4 R$ 0,02) vem do motor (Lince 26/12/2026)
      tese = $a.tese; catalisadores = $a.catalisadores; riscos = $a.riscos; veredito = $ver; veto = [string]$a.vetoAdvogado; consenso = $a.consenso
    }
  }
  [void]$ativos.Add($obj)
  [void]$tabela.Add([pscustomobject]@{ t = $a.ticker; preco = $preco; dcf = $d.justo; bazin = $bazin; graham = $graham; teto = $teto; nota = $nota; ver = $ver })
}

# ---------------- FIIs ----------------
foreach ($f in $P.fiis) {
  if ($f.cerrado.Length -ne 11) { throw "$($f.ticker): campo cerrado precisa de 11 digitos" }
  $ke = [double]$f.ke; $g = [double]$f.g; $preco = [double]$f.preco
  if ($ke -lt $KE_MIN -or $ke -gt 0.15) { throw "$($f.ticker): ke $ke fora de 0,13-0,15" }
  if ($g -gt $G_MAX) { throw "$($f.ticker): g $g acima de 0,04" }
  $recA = [double]$f.rec * 12
  $justo = $recA * (1 + $g) / ($ke - $g); $maxC = (Rnd $justo 2) * (1 - $MS)
  # pago = 0 (mes sem distribuicao): cobertura indefinida -> null (evita Infinity, JSON invalido)
  $pvp = $preco / [double]$f.vp; $cob = if ([double]$f.pago -gt 0) { [double]$f.rec / [double]$f.pago } else { $null }
  $c10 = ([double]$f.rec -ge [double]$f.pago); $c13 = ($pvp -le 1.0)
  $m = $f.cerrado.ToCharArray() | ForEach-Object { $_ -eq '1' }
  $bits = @($m[0..8]) + @($c10) + @($m[9], $m[10]) + @($c13)
  $nota = @($bits | Where-Object { $_ }).Count
  $motivos = @()
  if ($nota -lt 9) { $motivos += (U 'nota abaixo de 9/13') }
  if ($pvp -gt 1.05) { $motivos += ('P/VP ' + (Rnd $pvp) + ' > 1,05') }
  if (-not $c10) { $motivos += ((U 'dividendo não coberto pelo recorrente (') + (Rnd ($cob * 100) 0) + '%)') }
  if ($preco -gt $maxC) { $motivos += ((U 'sem margem de segurança de 20% (máx. ') + (Brl $maxC) + ')') }
  if ([double]$f.vacancia -ge 15) { $motivos += ((U 'vacância alta (') + $f.vacancia + '%)') }
  if ($f.status -and $f.status -ne (U 'Saudável')) { $motivos += ('status: ' + $f.status + (U ' (sem aporte até revisão)')) }
  $trava = ($f.tipo -eq 'Papel' -and $pvp -gt 1.0); if ($trava) { $motivos += (U 'TRAVA: papel com P/VP acima de 1,00 não recebe aporte') }
  if ($f.vetoAdvogado) { $motivos += ('ponto de aten'+[char]0xE7+[char]0xE3+'o do Advogado do Diabo (calibra o peso, n'+[char]0xE3+'o bloqueia): ' + $f.vetoAdvogado) }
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
      cobertura = $(if ($null -eq $cob) { $null } else { Rnd ($cob * 100) 0 }); coberto = [bool]$c10; vacancia = $f.vacancia; liquidezMi = $f.liquidezMi; cri = $f.cri
      criterios = $crit; pontos = $nota; motivos = $motivos; notaFinal = (Rnd ($nota / 13 * 10) 2); indexador = $f.indexador; wault = $f.wault
      tese = $f.tese; catalisadores = $f.catalisadores; riscos = $f.riscos; veredito = $ver; veto = [string]$f.vetoAdvogado; consenso = $f.consenso; trava = [bool]$trava; recomendacaoQual = $f.recomendacaoQual; porqueQual = $f.porqueQual
    }
  }
  [void]$ativos.Add($obj)
  [void]$tabela.Add([pscustomobject]@{ t = $f.ticker; preco = $preco; dcf = $justo; bazin = $null; graham = $null; teto = $maxC; nota = $nota; ver = $ver })
}

# ---------------- RADAR ANTICICLICO (sem saldo; dados oficiais ainda nao confirmados nao viram numero) ----------------
foreach ($r in @($P.radarFiis)) {
  if (-not $r) { continue }
  $pvpR = if ($null -ne $r.pvpReal) { [double]$r.pvpReal } else { $null }
  $papel = ($r.tipo -eq 'Papel')
  $ult = $(if ($null -ne $r.pvpUltimoConhecido) { [double]$r.pvpUltimoConhecido } else { $null })
  $trava = ($papel -and ($r.trava -eq $true -or ($null -ne $pvpR -and $pvpR -gt 1.0) -or ($null -eq $pvpR -and $null -ne $ult -and $ult -gt 1.0)))   # fail-closed: sem P/VP atual vale o ultimo conhecido
  $semPvp = ($papel -and $null -eq $pvpR)
  $mot = @(); if ($r.vetoAdvogado) { $mot += ('ponto de aten'+[char]0xE7+[char]0xE3+'o do Advogado do Diabo (calibra o peso, n'+[char]0xE3+'o bloqueia): ' + $r.vetoAdvogado) }; if ($trava) { $mot += (U 'TRAVA: papel com P/VP acima de 1,00 não recebe aporte') + $(if ($null -eq $pvpR -and $null -ne $ult) { (U ' (último P/VP conhecido ') + $ult.ToString('N2', [Globalization.CultureInfo]'pt-BR') + ', ' + $r.pvpUltimoData + (U '; sem informe atual)') } else { '' }) } elseif ($semPvp) { $mot += (U 'P/VP não confirmado: sem aporte até o informe oficial liberar a trava (P/VP ≤ 1,00)') }
  $obj = [ordered]@{
    id = $r.ticker; ticker = $r.ticker; nome = $r.nome; classe = 'fiis'; setor = $r.setor; tipoF = $r.tipo; moeda = 'BRL'
    qtd = 0; pm = $null; preco = $(if ($null -ne $r.preco) { [double]$r.preco } else { $null }); nota = $null; notaMax = 13; teto = $null; status = (U 'Saudável'); radar = $true
    val = [ordered]@{
      radar = $true; metodo = (U 'Radar anticíclico: dados oficiais não confirmados — sem DCF/nota até o informe mensal')
      info = ('Indexador: ' + $r.indexador + ' · ' + $r.cri); indexador = $r.indexador; cri = $r.cri; pvp = $pvpR; pvpUltimoConhecido = $ult; trava = $trava; veto = [string]$r.vetoAdvogado; bloqueioCompra = ($papel -and $trava); consenso = $r.consenso
      veredito = $(if ($trava) { 'TRAVADO P/VP > 1' } else { 'RADAR ANTICICLICO' }); motivos = $mot; tese = $r.porque; fontes = $r.fontes
    }
  }
  [void]$ativos.Add($obj)
}
foreach ($r in @($P.radarEtfs)) {
  if (-not $r) { continue }
  $obj = [ordered]@{
    id = $r.ticker; ticker = $r.ticker; nome = $r.nome; classe = 'etfs'; setor = [string][char]0x2014; moeda = 'USD'
    qtd = 0; pm = $null; preco = $(if ($null -ne $r.preco) { [double]$r.preco } else { $null }); nota = $null; notaMax = 10; teto = $null; status = (U 'Saudável'); radar = $true; score = $r.score
    val = [ordered]@{ radar = $true; semAporte = (U 'Só referência: sem aporte por decisão do dono (aportes pequenos demais para remessa ao exterior)'); info = $r.info; veredito = 'RADAR ANTICICLICO'; tese = $r.porque; rank = $r.rank; recomendacao = $r.recomendacao; pesoAnticiclico = $r.pesoAnticiclico; precoData = $r.precoData; veto = [string]$r.vetoAdvogado; consenso = $r.consenso }
  }
  # sem aporte: textos antigos de "compre" do card 05 nao vao para o app
  $obj.val.tese = $obj.val.semAporte; $obj.val.recomendacao = $null; $obj.val.pesoAnticiclico = $null; $obj.val.consenso = $null
  [void]$ativos.Add($obj)
}

# ---------------- RF, ETFs, BTC, Caixa ----------------
# Internacional (decisao do dono, 21/12/2026): aporte SO nos ETFs com notaAUVP (B3), em divisao fixa pelo peso das notas; os demais ficam sem aporte.
$somaAUVP = 0.0; foreach ($o in $P.outros) { if ($o.classe -eq 'etfs' -and [double]$o.notaAUVP -gt 0) { $somaAUVP += [double]$o.notaAUVP } }
foreach ($o in $P.outros) {
  $peso = $null; $semAp = $null; $cons = $o.consenso; $ver0 = $o.veredito; $rec0 = $o.recomendacao; $tese0 = $o.porque
  if ($o.classe -eq 'etfs') {
    if ([double]$o.notaAUVP -gt 0) { $peso = Rnd ([double]$o.notaAUVP / $somaAUVP * 100) 2; $cons = [ordered]@{ tetoExposicaoPct = 10; risco = 'baixo'; racional = (U ('Divisão fixa decidida pelo dono: nota AUVP ' + $o.notaAUVP + ' de ' + $somaAUVP + '.')) } }
    else { $semAp = (U 'Mantido no exterior, sem novos aportes por decisão do dono'); $ver0 = $semAp; $tese0 = $semAp; $rec0 = $null; $cons = $null }
  }
  $id = if ($o.id) { $o.id } else { $o.ticker }
  $moeda = if ($o.moeda) { $o.moeda } else { 'BRL' }
  [void]$ativos.Add([ordered]@{
    id = $id; ticker = $o.ticker; classe = $o.classe; setor = [string][char]0x2014; moeda = $moeda; qtd = $o.qtd
    pm = $(if ([double]$o.qtd -gt 0) { Rnd ($o.investido / $o.qtd) 4 } else { $null }); preco = $(if ([double]$o.qtd -gt 0) { Rnd ($o.saldo / $o.qtd) 4 } else { [double]$o.preco }); nota = $null; notaMax = 10; teto = $null; status = (U 'Saudável')
    nota1 = $false; score = $o.score; val = [ordered]@{ info = $o.info; investido = $o.investido; saldo = $o.saldo; veredito = $ver0; rank = $o.rank; recomendacao = $rec0; tese = $tese0; pesoAnticiclico = $o.pesoAnticiclico; pesoRF = $o.pesoRF; precoData = $o.precoData; veto = [string]$o.vetoAdvogado; consenso = $cons; notaAUVP = $o.notaAUVP; pesoFixo = $peso; semAporte = $semAp; semTetoAtivo = [bool]$o.semTetoAtivo }
  })
}

# ---------------- Resumo de alocacao ----------------
$tot = 0.0; $porClasse = @{}; $porSetor = @{}
foreach ($a in $ativos) {
  $v = [double]$a.qtd * [double]$a.preco * ($(if ($a.moeda -eq 'USD') { $fx } else { 1 }))
  $tot += $v; $porClasse[$a.classe] = [double]$porClasse[$a.classe] + $v
  if ($v -gt 0 -and $a.setor -and $a.setor -ne [string][char]0x2014) { $porSetor[$a.setor] = [double]$porSetor[$a.setor] + $v }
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
# ---------------- Badges + pesos (Peso na Classe e Peso na Carteira: atual x alvo) ----------------
# Peso-Alvo na Classe = Nota Final / soma das notas do grupo x % do grupo na classe (acoes 100%; FIIs: Tijolo 70% / Papel 30%; ETFs 100% por score do card 05).
# Peso-Alvo na Carteira = Peso-Alvo na Classe x meta da classe. Rebalanceamento so por aporte.
$metaCl = @{}; foreach ($c in $P.classes) { $metaCl[$c.id] = [double]$c.meta }
$vl = @{}; $gp = @{}; $gn = @{}
foreach ($a in $ativos) {
  $vl[$a.id] = [double]$a.qtd * [double]$a.preco * ($(if ($a.moeda -eq 'USD') { $fx } else { 1 }))
  $nt = $null; $g = $a.classe; $gpct = 100.0
  if ($a.classe -eq 'acoes' -and $a.val.notaFinal) { $nt = [double]$a.val.notaFinal }
  elseif ($a.classe -eq 'fiis') { $g = 'fiis-' + $a.tipoF; $gpct = $(if ($a.tipoF -eq 'Papel') { 30.0 } else { 70.0 }); if ($null -ne $a.nota) { $nt = [double]$a.val.notaFinal } }
  elseif ($a.classe -eq 'etfs') { if ($a.val.pesoFixo) { $nt = [double]$a.val.pesoFixo } }
  elseif ($a.classe -in 'tesouro', 'cripto') { $nt = 1.0 }
  $gp[$a.id] = @{ g = $g; pct = $gpct; nota = $nt }
  if ($null -ne $nt) { $gn[$g] = [double]$gn[$g] + $nt }
}
foreach ($a in $ativos) {
  $v = $a.val; $x = $gp[$a.id]; $badge = $null
  if ($a.classe -eq 'etfs') { $badge = $(if ($v.semAporte) { 'SEM APORTE' } else { 'APORTE FIXO' }) }
  elseif ($a.radar) { $badge = $(if ($v.trava) { 'TRAVADO P/VP > 1' } else { 'RADAR ANTICICLICO' }) }
  elseif ($a.classe -eq 'fiis' -and $a.tipoF -eq 'Papel' -and [double]$a.val.pvp -gt 1.0) { $badge = 'TRAVADO P/VP > 1' }
  elseif ($a.classe -in 'acoes', 'fiis') { $badge = $(if ($v.veredito -eq 'COMPRAR' -and -not $v.obs) { 'COMPRAR' } else { 'AGUARDAR' }) }
  $pCA = $null; $pCAl = $null
  if ($null -ne $x.nota -and $gn[$x.g] -gt 0) { $pCAl = $x.nota / $gn[$x.g] * $x.pct }
  $pCt = [double]$porClasse[$a.classe]; if ($pCt -gt 0) { $pCA = $vl[$a.id] / $pCt * 100 }
  $a['badge'] = $badge
  $a['pesos'] = [ordered]@{
    grupo = $x.g; notaPeso = $(if ($null -ne $x.nota) { Rnd $x.nota 2 } else { $null })
    classeAtual = $(if ($null -ne $pCA) { Rnd $pCA 1 } else { $null }); classeAlvo = $(if ($null -ne $pCAl) { Rnd $pCAl 1 } else { $null })
    carteiraAtual = (Rnd ($vl[$a.id] / $tot * 100) 1); carteiraAlvo = $(if ($null -ne $pCAl) { Rnd ($pCAl * $metaCl[$a.classe] / 100) 1 } else { $null })
    tetoExposicao = $(if ($v -and $v.consenso -and $null -ne $v.consenso.tetoExposicaoPct) { [double]$v.consenso.tetoExposicaoPct } else { 10.0 })
  }
}
$vT = 0.0; $vP = 0.0; foreach ($a in $ativos) { if ($a.classe -eq 'fiis') { if ($a.tipoF -eq 'Papel') { $vP += $vl[$a.id] } else { $vT += $vl[$a.id] } } }
$fiisSplit = [ordered]@{ tijoloPct = $(if ($vT + $vP -gt 0) { Rnd ($vT / ($vT + $vP) * 100) 1 } else { 0 }); papelPct = $(if ($vT + $vP -gt 0) { Rnd ($vP / ($vT + $vP) * 100) 1 } else { 0 }); alvoNeutro = '70/30'; alvoMaxPapel = '60/40'; fundos = 19; obs = (U 'Papel sem P/VP oficial confirmado: 30% reservado (neutro), sem distribuição por nota até o informe liberar a trava P/VP ≤ 1,00.') }
$taxa = [double]$P.politicaRF.ipcaLongoAtual
$regraRF = ($P.politicaRF.faixas | Where-Object { $taxa -ge $_.min } | Select-Object -First 1).acao

# Revisao unica do caixa: sobe sempre que o saldo oficial muda, seja quem for que editou o premissas.
$cxAtivo = @($P.outros | Where-Object { $_.ticker -eq 'Caixa BTG' })
$cxVal = $(if ($cxAtivo.Count) { Rnd ([double]$cxAtivo[0].saldo) } else { 0.0 })
$cxRev = 1
if ($old -and $old.caixaRev) { $cxRev = [int]$old.caixaRev; if ([math]::Abs([double]$old.caixaValor - $cxVal) -gt 0.005) { $cxRev++ } }

$dados = [ordered]@{
  # versao com fuso: o app compara instantes (base x cotacao ao vivo)
  versao = (Get-Date).ToString('yyyy-MM-ddTHH:mm:sszzz'); dataBase = $P.data; aviso = $P.aviso
  fx = $fx; fonteFx = $P.fonteFx; classes = $P.classes; settings = $P.settings
  politicaRF = [ordered]@{ ipcaLongoAtual = $taxa; regraAtual = $regraRF; fonteTaxa = $P.politicaRF.fonteTaxa }
  contas = $P.contas; aReceber = $P.aReceber
  lancamentosAplicados = @(if ($P.lancamentosAplicados) { $P.lancamentosAplicados | ForEach-Object { [string]$_ } })
  lancamentosCancelados = @(if ($P.lancamentosCancelados) { $P.lancamentosCancelados | ForEach-Object { [string]$_ } })
  lancamentosConciliar = @(if ($P.lancamentosConciliar) { $P.lancamentosConciliar | ForEach-Object { [string]$_ } })
  lancamentosManuais = @(if ($P.lancamentosManuais) { $P.lancamentosManuais })
  movimentos = @(if ($P.movimentos) { $P.movimentos })
  proventosB3 = @(if ($P.proventosB3) { $P.proventosB3 })
  proventosB3AReceber = $P.proventosB3AReceber
  caixaRev = $cxRev; caixaValor = $cxVal; caixaDecididos = $(if ($P.caixaDecididos) { $P.caixaDecididos } else { @{} })
  resumo = [ordered]@{ total = (Rnd $tot); totalUSD = $P.contas.offshore.totalUSD; classes = $cls; setores = $sets; fiis = $fiisSplit }
  ativos = $ativos
  alertas = @(if ($old -and $old.alertas) { $old.alertas | Where-Object { $_.titulo } })
  eventos = @(if ($old -and $old.eventos) { $old.eventos | Where-Object { $_.ticker -and $_.data } })
  comite = $P.comite
  boletim = $(if ($old -and $old.boletim) { $old.boletim } else { $null })
  analisesResultados = @(if ($old -and $old.analisesResultados) { $old.analisesResultados | Where-Object { $_.id } | Select-Object -First 40 })
  ideias = @(if ($old -and $old.ideias) { $old.ideias | Where-Object { $_.id -and $_.ticker } | Select-Object -First 30 })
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

# ---------------- val.v2 (motor novo, 02/01/2027): so ACRESCENTA val.v2; nenhum campo antigo muda ----------------
$nodeExe = Get-Command node -ErrorAction SilentlyContinue
if ($nodeExe) {
  & $nodeExe.Source (Join-Path $PSScriptRoot 'valuation_v2_aplicar.js') $outPath
  if ($LASTEXITCODE -ne 0) { throw 'valuation_v2_aplicar.js falhou (val.v2 nao gravado)' }
} else { throw 'node nao encontrado: val.v2 nao gravado' }
