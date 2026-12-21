# validar_dados.ps1 - Auditor matematico da base de dados (OBRIGATORIO em toda varredura / Comite Mensal)
# Recalcula, de forma INDEPENDENTE do valuation.ps1, todos os 15 ativos de acoes e 11 FIIs e compara com
# premissas.json, carteira_dados.json e (opcional) relatorio_aporte_mensal.md. Qualquer divergencia = exit code 1.
# Uso: powershell -NoProfile -ExecutionPolicy Bypass -File validar_dados.ps1 [-SemRelatorio] [-Tabelas]
#   -Tabelas  imprime as tabelas markdown canonicas (para colar no relatorio sem digitar numeros)
# Salvo em ASCII puro (PowerShell 5.1). Zero divergencias = exit 0.
param([switch]$SemRelatorio, [switch]$Tabelas)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$inv = [Globalization.CultureInfo]::InvariantCulture
$utf8 = New-Object Text.UTF8Encoding $false
function ReadJson($p) { [IO.File]::ReadAllText($p, $utf8) | ConvertFrom-Json }
function R2([double]$v, [int]$d = 2) { [math]::Round($v, $d, [MidpointRounding]::AwayFromZero) }

# ---- custodia: tickers EXATOS (acoes = ON/PN da custodia, nunca Units; FIIs = cotas) ----
$ACOES = @('KLBN4','CMIG4','BBAS3','WEGE3','ITSA4','ABEV3','BBDC3','VALE3','EGIE3','FLRY3','PSSA3','PETR4','BBSE3','SAPR4','ALUP4')
$FIIS  = @('RBVA11','KNRI11','HGLG11','JSRE11','HGRE11','LVBI11','BTLG11','PMLL11','HSLG11','HGBS11','ALZR11')
$UNITS_PROIBIDAS = @('KLBN11','SAPR11','ALUP11','TAEE11','BPAC11')

$erros = New-Object System.Collections.ArrayList
$avisos = New-Object System.Collections.ArrayList
$nChecks = 0
function Chk([bool]$ok, [string]$msg) { $script:nChecks++; if (-not $ok) { [void]$script:erros.Add($msg) } }
function Near($a, $b, [double]$tol, [string]$msg) {
  $script:nChecks++
  if ($null -eq $a -or $null -eq $b) { [void]$script:erros.Add("$msg (valor ausente: a=$a b=$b)"); return }
  if ([math]::Abs([double]$a - [double]$b) -gt $tol) { [void]$script:erros.Add("$msg (esperado $b, encontrado $a)") }
}

$P = ReadJson (Join-Path $root 'premissas.json')
$D = ReadJson (Join-Path $root 'carteira_dados.json')
$KE_MIN = 0.13; $KE_MAX = 0.15; $G_MAX = 0.04; $MS = 0.20
# Margem de seguranca dinamica (reimplementada AQUI, independente do motor): ciclica 25%; nota Buffett >= 8,5 e moat Forte 10%; nota 7,0-8,4 e moat nao Fraco 15%; demais 20%
function MargV($pa) { if ($null -eq $pa.notaBuffett) { return 0.20 }; $nb = [double]$pa.notaBuffett; $mo = [string]$pa.moatClasse; if ($pa.perfil -eq 'ciclica') { return 0.25 }; if ($nb -ge 8.5 -and $mo -eq 'Forte') { return 0.10 }; if ($nb -ge 7.0 -and $mo -ne 'Fraco') { return 0.15 }; return 0.20 }

# ---- 1) tickers exatos ----
$tkP = @($P.acoes | % { $_.ticker }); $tkF = @($P.fiis | % { $_.ticker })
Chk (($tkP -join ',') -eq ($ACOES -join ',')) ("premissas.acoes difere da custodia: " + ($tkP -join ','))
Chk ((@($tkF | ? { $FIIS -contains $_ }) -join ',') -eq ($FIIS -join ',')) ("premissas.fiis nao contem a custodia: " + ($tkF -join ','))
$byId = @{}; foreach ($a in $D.ativos) { $byId[$a.ticker] = $a }
foreach ($t in ($ACOES + $FIIS)) { Chk ($byId.ContainsKey($t)) "carteira_dados.json sem o ativo $t" }
foreach ($a in $D.ativos) { Chk (-not ($UNITS_PROIBIDAS -contains $a.ticker)) ("ticker de UNIT na base: " + $a.ticker) }
# Carteira Ideal de 19 FIIs (13 Tijolo + 6 Papel/FI-Infra) + IFRI11 em monitoramento; ETFs-alvo; trava de P/VP > 1 nos de papel; pesos-alvo fecham
$IDEAL = @('HGLG11','LVBI11','BTLG11','HGRE11','XPML11','HGRU11','HGBS11','PMLL11','RBVA11','KNRI11','HSLG11','JSRE11','ALZR11','HGCR11','AFHI11','KNSC11','KNCR11','CDII11','JURO11','IFRI11')
foreach ($t in $IDEAL) { Chk ($byId.ContainsKey($t)) "carteira ideal de FIIs: falta $t" }
# Internacional (dono, 21/12/2026): 3 ETFs da B3 com divisao fixa 5/3/17 (20/12/68); ETFs no exterior sem novos aportes
$AUVP = @{ GPUS11 = 5; GOLD11 = 3; MUND11 = 17 }
foreach ($t in $AUVP.Keys) {
  Chk ($byId.ContainsKey($t)) "ETF-alvo ausente: $t"
  if ($byId.ContainsKey($t)) { $a = $byId[$t]; Chk ($a.moeda -eq 'BRL') "$t : moeda deve ser BRL"; Near $a.val.pesoFixo (R2 ($AUVP[$t] / 25 * 100)) 0.001 "$t : peso fixo da nota AUVP"; Chk (-not $a.val.semAporte) "$t : nao pode estar sem aporte" }
}
foreach ($t in @('SPHQ','VOO')) { Chk ($byId.ContainsKey($t)) "posicao no exterior ausente: $t" }
foreach ($a in $D.ativos) { if ($a.classe -eq 'etfs' -and -not $AUVP.ContainsKey([string]$a.ticker)) { Chk ([bool]$a.val.semAporte) ($a.ticker + ': ETF fora dos 3 da B3 precisa estar sem aporte') } }
foreach ($a in $D.ativos) {
  if ($a.classe -eq 'fiis' -and $a.tipoF -eq 'Papel') {
    $pv = $a.val.pvp; if ($a.val.radar -and $null -ne $a.val.pvp) { $pv = $a.val.pvp }
    if ($null -ne $pv -and [double]$pv -gt 1.0) { Chk ($a.badge -eq 'TRAVADO P/VP > 1') ($a.ticker + ': papel com P/VP > 1,00 sem a trava') }
    if ($null -eq $pv) { Chk ($a.badge -ne 'COMPRAR') ($a.ticker + ': papel sem P/VP confirmado nao pode estar COMPRAR') }
  }
  if ($a.badge -eq 'COMPRAR' -and $a.classe -in 'acoes','fiis') { Chk ($a.val.veredito -eq 'COMPRAR') ($a.ticker + ': badge COMPRAR mas veredito do motor = ' + $a.val.veredito) }
}
foreach ($g in @(@('acoes','acoes',100),@('fiis','Tijolo',70))) {
  $s = 0.0; foreach ($a in $D.ativos) { if ($a.classe -eq $g[0] -and $a.pesos -and $null -ne $a.pesos.classeAlvo -and ($g[0] -eq 'acoes' -or $a.tipoF -eq $g[1])) { $s += [double]$a.pesos.classeAlvo } }
  Near $s $g[2] 0.51 ("soma dos pesos-alvo na classe: " + $g[0] + ' ' + $g[1])
}
$dup = @($D.ativos | Group-Object ticker | ? { $_.Count -gt 1 }); Chk ($dup.Count -eq 0) ("tickers duplicados: " + (($dup | % { $_.Name }) -join ','))

# ---- 2) criterios do Cerrado (lista fixa; precisa bater com o motor) ----
$autoBits = @{}

# ---- 3) ACOES ----
$linhasAc = @()
foreach ($pa in $P.acoes) {
  $t = $pa.ticker; $a = $byId[$t]; if (-not $a) { continue }
  $v = $a.val; $vpm = $v.premissas
  foreach ($f in 'lpa','vpa','dpa','roe5a','ke','gIni','g','preco') { Chk ($null -ne $pa.$f) "$t : premissas sem o campo '$f'" }
  if ($null -eq $pa.lpa -or $null -eq $pa.vpa -or $null -eq $pa.roe5a) { continue }
  Chk ($pa.PSObject.Properties.Name -notcontains 'roe') "$t : campo ambiguo 'roe' em premissas (use roe5a; o ROE 12m e calculado = LPA/VPA)"
  $lpa = [double]$pa.lpa; $vpa = [double]$pa.vpa; $dpa = [double]$pa.dpa; $preco = [double]$pa.preco
  if ($dpa -gt $lpa) { [void]$script:avisos.Add("$t : payout DPA/LPA = $([math]::Round($dpa / $lpa * 100,0))% (> 100%)") }
  if ([math]::Abs($lpa / $vpa - [double]$pa.roe5a) -gt 0.10) { [void]$script:avisos.Add("$t : ROE 12m ($([math]::Round($lpa / $vpa * 100,1))%) x ROE 5a ($([math]::Round([double]$pa.roe5a * 100,1))%) divergem > 10 p.p.") }
  Chk ($lpa -gt 0) "$t : LPA 12m deve ser > 0 (usar LPA normalizado se o lucro foi negativo)"
  Chk ($vpa -gt 0) "$t : VPA deve ser > 0"
  Chk ($dpa -ge 0) "$t : DPA negativo"
  Chk ([double]$pa.roe5a -gt -1 -and [double]$pa.roe5a -lt 1.5) "$t : roe5a fora de escala (use fracao: 0,15 = 15%)"
  $ke = [math]::Max([double]$pa.ke, $KE_MIN); $g = [math]::Min([double]$pa.g, $G_MAX); $gi = [double]$pa.gIni
  Chk ([double]$pa.ke -ge $KE_MIN -and [double]$pa.ke -le $KE_MAX) "$t : ke fora de 0,13-0,15 ($($pa.ke))"
  Chk ([double]$pa.g -le $G_MAX) "$t : g acima de 0,04 ($($pa.g))"
  $roe12 = $lpa / $vpa
  Chk ($gi -lt $roe12) "$t : gIni ($gi) >= ROE 12m ($([math]::Round($roe12,4)))"
  # DCF independente
  $l = $lpa; $pv = 0.0
  for ($i = 1; $i -le 10; $i++) {
    $gt = if ($i -le 5) { $gi } else { $gi + ($g - $gi) * ($i - 5) / 5 }
    $l = $l * (1 + $gt); $fc = [math]::Max(0.0, $l * (1 - $gt / $roe12)); $pv += $fc / [math]::Pow(1 + $ke, $i)
  }
  $tv = ($l * (1 + $g) * (1 - $g / $roe12)) / ($ke - $g); $dcf = $pv + $tv / [math]::Pow(1 + $ke, 10)
  $y = if ($pa.perfil -eq 'ciclica') { [double]$P.settings.bazinCic } else { [double]$P.settings.bazinPer }
  $bazin = $dpa / ($y / 100); $graham = [math]::Sqrt(22.5 * $lpa * $vpa)
  $ms = MargV $pa; $maxC = $dcf * (1 - $ms); $teto = [math]::Min($bazin, $maxC)
  $pl = $preco / $lpa; $pvp = $preco / $vpa; $dy = $dpa / $preco * 100
  $mDcf = ($dcf - $preco) / $dcf * 100; $mGr = ($graham - $preco) / $graham * 100
  # json: campos canonicos (topo e val devem ser iguais entre si e ao recalculo)
  $tol = 0.0051
  Near $a.preco $preco $tol "$t : preco (json x premissas)"
  Near $vpm.lpa $lpa 0.00001 "$t : LPA (val.premissas x premissas)"
  Near $vpm.vpa $vpa 0.00001 "$t : VPA (val.premissas x premissas)"
  Near $vpm.dpa $dpa 0.00001 "$t : DPA (val.premissas x premissas)"
  Near $vpm.roe12m $roe12 0.00051 "$t : ROE 12m (= LPA/VPA)"
  Near $vpm.roe5a ([double]$pa.roe5a) 0.00001 "$t : ROE medio 5a (val.premissas x premissas)"
  Chk ($vpm.roe12m -ne $vpm.roe5a -or $roe12 -eq [double]$pa.roe5a) "$t : ROE 12m e ROE 5a identicos (provavel mistura)"
  Near $v.pl $pl 0.051 "$t : P/L = preco/LPA"
  Near $v.pvp $pvp $tol "$t : P/VP = preco/VPA"
  Near $v.graham $graham $tol "$t : Graham = sqrt(22,5*LPA*VPA)"
  Near $a.graham $graham $tol "$t : Graham (topo)"
  Near $v.bazin $bazin $tol "$t : Bazin = DPA / DY minimo ($y%)"
  Near $a.bazin $bazin $tol "$t : Bazin (topo)"
  Near $v.dcf $dcf 0.0101 "$t : DCF"
  Near $a.justo $dcf 0.0101 "$t : DCF (topo)"
  Near $v.precoMaxCompra ($v.dcf * (1 - $ms)) 0.0051 "$t : Preco maximo = DCF x (1 - margem exigida)"
  Near $v.margemExigida ($ms * 100) 0.01 "$t : margem exigida dinamica (Buffett/moat/perfil)"
  Near $v.precoMaxCompra $maxC 0.0101 "$t : Preco maximo (recalculo independente)"
  Near $v.teto ([math]::Min([double]$v.bazin, [double]$v.precoMaxCompra)) 0.0051 "$t : Teto = min(Bazin, DCF x (1 - margem))"
  Near $a.teto $v.teto 0.00001 "$t : teto (topo x val)"
  Near $v.dy $dy 0.051 "$t : DY 12m = DPA/preco"
  Near $v.margem $mDcf 0.051 "$t : margem DCF"
  Near $v.margemGraham $mGr 0.51 "$t : margem Graham"
  Near $a.pvp $v.pvp 0.00001 "$t : P/VP (topo x val)"
  Chk ($v.pontos -ge 0) "$t : sem pontos do Cerrado"
  $sValV = [math]::Max(0.0, [math]::Min(10.0, 5 + (($mDcf + $mGr) / 2) / 5)); $sBzV = [math]::Max(0.0, [math]::Min(10.0, 5 + (($bazin / $preco - 1) * 100) / 5))
  Near $v.scoreVal $sValV 0.011 "$t : score Valuation (DCF/Graham)"; Near $v.scoreBazin $sBzV 0.011 "$t : score Bazin recorrente"
  if ($null -ne $pa.notaBuffett) { Chk ([double]$pa.notaBuffett -ge 0 -and [double]$pa.notaBuffett -le 10) "$t : notaBuffett fora de 0-10"; Near $v.buffett.nota ([double]$pa.notaBuffett) 0.00001 "$t : nota Buffett (val x premissas)" }
  # Cerrado: bit 1 = ROE 5a > 15% (automatico), bits 16/17 automaticos
  $cer = [string]$pa.cerrado; Chk ($cer.Length -eq 15) "$t : cerrado precisa de 15 digitos"
  if ($cer.Length -eq 15) {
    $b1 = ([double]$pa.roe5a -gt 0.15)
    Chk (($cer[0] -eq '1') -eq $b1) "$t : Cerrado criterio 1 (ROE 5a > 15%) = $($cer[0]) mas roe5a = $($pa.roe5a)"
    $c16 = ($pl -lt 15 -and $pvp -lt 2); $c17 = ($preco -le $maxC)
    $pts = @($cer.ToCharArray() | ? { $_ -eq '1' }).Count + [int]$c16 + [int]$c17
    Near $v.pontos $pts 0 "$t : pontos do Cerrado (esperado $pts)"
    Near $a.nota (R2 ($pts / 17 * 10) 1) 0.0501 "$t : nota do Cerrado"
    $c = @($v.criterios); Chk ($c.Count -eq 17) "$t : checklist com $($c.Count) criterios (esperado 17)"
    if ($c.Count -eq 17) {
      Chk ([bool]$c[0].ok -eq $b1) "$t : checklist criterio 1 diverge de roe5a"
      Chk ([bool]$c[15].ok -eq $c16) "$t : checklist criterio 16 (P/L<15 e P/VP<2) diverge"
      Chk ([bool]$c[16].ok -eq $c17) "$t : checklist criterio 17 (preco <= DCF x (1 - margem exigida)) diverge"
      Chk ((@($c | ? { $_.ok }).Count) -eq $pts) "$t : checklist marca $((@($c | ? { $_.ok }).Count)) criterios, pontos = $pts"
    }
    $nota = R2 ($pts / 17 * 10) 1
    # veredito
    $mot = 0; if ($nota -lt 7) { $mot++ }; if ($preco -gt $bazin) { $mot++ }; if (-not $c17) { $mot++ }; if ($pa.status -and ([string]$pa.status) -notmatch '^Sa') { $mot++ }; if ($pa.vetoAdvogado) { $mot++ }
    $ver = if ($mot -eq 0) { 'COMPRAR' } elseif ($nota -ge 7) { 'MANTER' } else { 'OBS' }
    $vj = [string]$v.veredito
    $okV = if ($ver -eq 'COMPRAR') { $vj -eq 'COMPRAR' } elseif ($ver -eq 'MANTER') { $vj -eq 'MANTER' } else { $vj -like 'MANTER*OBSERVA*' }
    Chk $okV "$t : veredito '$vj' incoerente com os numeros (esperado $ver)"
  }
  # texto dos motivos (rodape) deve citar os mesmos numeros
  foreach ($m in @($v.motivos)) {
    $s = [string]$m
    if ($s -match 'Bazin R\$ ([\d\.]+,\d{2})') { $x = [double]::Parse(($Matches[1] -replace '\.', '' -replace ',', '.'), $inv); Near $x $v.bazin 0.0051 "$t : motivo cita Bazin diferente do campo" }
    if ($s -match 'm.x\. R\$ ([\d\.]+,\d{2})') { $x = [double]::Parse(($Matches[1] -replace '\.', '' -replace ',', '.'), $inv); Near $x $v.precoMaxCompra 0.0051 "$t : motivo cita preco maximo diferente do campo" }
  }
  $linhasAc += [pscustomobject]@{ t = $t; preco = $preco; dcf = $v.dcf; max = $v.precoMaxCompra; bazin = $v.bazin; graham = $v.graham; st = $a.status; mg = $v.margem; nota = $a.nota; ver = $v.veredito; roe12 = $roe12; roe5 = [double]$pa.roe5a }
}

# ---- 4) FIIs ----
$linhasFi = @()
foreach ($pf in $P.fiis) {
  $t = $pf.ticker; $a = $byId[$t]; if (-not $a) { continue }
  $v = $a.val; $vpm = $v.premissas
  foreach ($f in 'vp','rec','naoRec','pago','vacancia','ke','g','preco') { Chk ($null -ne $pf.$f) "$t : premissas sem o campo '$f'" }
  if ($null -eq $pf.vp -or $null -eq $pf.rec) { continue }
  $vp = [double]$pf.vp; $rec = [double]$pf.rec; $nr = [double]$pf.naoRec; $pago = [double]$pf.pago; $preco = [double]$pf.preco
  Chk ($vp -gt 0) "$t : VP deve ser > 0"
  Chk ($rec -gt 0) "$t : rendimento recorrente deve ser > 0"
  Chk ([math]::Abs($rec + $nr - $pago) -le 0.0051) "$t : rec + naoRec ($($rec + $nr)) nao fecha com o pago ($pago)"
  $ke = [math]::Max([double]$pf.ke, $KE_MIN); $g = [math]::Min([double]$pf.g, $G_MAX)
  Chk ([double]$pf.ke -ge $KE_MIN -and [double]$pf.ke -le $KE_MAX) "$t : ke fora de 0,13-0,15"
  Chk ([double]$pf.g -le $G_MAX) "$t : g acima de 0,04"
  $justo = $rec * 12 * (1 + $g) / ($ke - $g); $maxC = $justo * (1 - $MS); $pvp = $preco / $vp; $cob = if ($pago -gt 0) { $rec / $pago * 100 } else { $null }
  $dyRec = $rec * 12 / $preco * 100; $dyPago = $pago * 12 / $preco * 100; $pffo = $preco / ($rec * 12)
  Near $a.preco $preco 0.0051 "$t : preco (json x premissas)"
  Near $vpm.vp $vp 0.00001 "$t : VP (val.premissas x premissas)"
  Near $v.pvp $pvp 0.0051 "$t : P/VP = preco/VP"
  Near $a.pvp $v.pvp 0.00001 "$t : P/VP (topo x val)"
  Near $v.dcf $justo 0.0101 "$t : valor justo (Gordon)"
  Near $a.justo $v.dcf 0.00001 "$t : valor justo (topo x val)"
  Near $v.precoMaxCompra ($v.dcf * 0.80) 0.0051 "$t : Preco maximo = justo x 0,80"
  Near $a.teto $v.precoMaxCompra 0.00001 "$t : teto (topo x val)"
  if ($null -ne $cob) { Near $v.cobertura $cob 0.51 "$t : cobertura = rec/pago" } else { Chk ($null -eq $v.cobertura) "$t : cobertura deve ser nula quando pago = 0" }
  Chk ([bool]$v.coberto -eq ($rec -ge $pago)) "$t : flag 'coberto' incoerente"
  Near $v.dyRec $dyRec 0.051 "$t : DY recorrente"
  Near $v.dyPago $dyPago 0.051 "$t : DY pago"
  Near $v.pffo $pffo 0.051 "$t : P/FFO"
  Near $v.vacancia ([double]$pf.vacancia) 0.0501 "$t : vacancia (json x premissas)"
  $cer = [string]$pf.cerrado; Chk ($cer.Length -eq 11) "$t : cerrado precisa de 11 digitos"
  if ($cer.Length -eq 11) {
    $m = $cer.ToCharArray() | % { $_ -eq '1' }
    $c10 = ($rec -ge $pago); $c13 = ($pvp -le 1.0)
    $bits = @($m[0..8]) + @($c10) + @($m[9], $m[10]) + @($c13)
    $pts = @($bits | ? { $_ }).Count
    Near $a.nota $pts 0 "$t : nota do Cerrado (esperado $pts/13)"
    $c = @($v.criterios); Chk ($c.Count -eq 13) "$t : checklist com $($c.Count) criterios (esperado 13)"
    if ($c.Count -eq 13) {
      Chk ([bool]$c[9].ok -eq $c10) "$t : checklist criterio 10 (recorrente cobre) diverge"
      Chk ([bool]$c[12].ok -eq $c13) "$t : checklist criterio 13 (P/VP<=1) diverge"
      Chk ((@($c | ? { $_.ok }).Count) -eq $pts) "$t : checklist marca $((@($c | ? { $_.ok }).Count)), pontos = $pts"
    }
    $mot = 0; if ($pts -lt 9) { $mot++ }; if ($pvp -gt 1.05) { $mot++ }; if (-not $c10) { $mot++ }; if ($preco -gt $maxC) { $mot++ }; if ([double]$pf.vacancia -ge 15) { $mot++ }; if ($pf.status -and ([string]$pf.status) -notmatch '^Sa') { $mot++ }
    $ver = if ($mot -eq 0) { 'COMPRAR' } elseif ($pts -ge 9) { 'MANTER' } else { 'OBS' }
    $vj = [string]$v.veredito
    $okV = if ($ver -eq 'COMPRAR') { $vj -eq 'COMPRAR' } elseif ($ver -eq 'MANTER') { $vj -eq 'MANTER' } else { $vj -like 'MANTER*OBSERVA*' }
    Chk $okV "$t : veredito '$vj' incoerente (esperado $ver)"
  }
  foreach ($mm in @($v.motivos)) {
    $s = [string]$mm
    if ($s -match 'm.x\. R\$ ([\d\.]+,\d{2})') { $x = [double]::Parse(($Matches[1] -replace '\.', '' -replace ',', '.'), $inv); Near $x $v.precoMaxCompra 0.0051 "$t : motivo cita preco maximo diferente do campo" }
  }
  $linhasFi += [pscustomobject]@{ t = $t; preco = $preco; dcf = $v.dcf; max = $v.precoMaxCompra; dyRec = $v.dyRec; pvp = $v.pvp; cob = $v.cobertura; mg = $v.margem; nota = $a.nota; ver = $v.veredito }
}

# ---- 5) patrimonio e bandas (soma das partes = total; percentuais somam 100) ----
$tot = 0.0; foreach ($a in $D.ativos) { $q = [double]$a.qtd; $pr = [double]$a.preco; $fx = if ($a.moeda -eq 'USD') { [double]$D.fx } else { 1.0 }; $tot += $q * $pr * $fx }
Near $D.resumo.total $tot 0.02 "resumo.total = soma de qtd x preco dos ativos"
$sp = 0.0; foreach ($c in $D.resumo.classes) { $sp += [double]$c.pct }
Near $sp 100 0.31 "soma dos percentuais das classes"

# ---- 6) relatorio (texto do Comite) x JSON ----
function ParseNum([string]$s) { $s = $s.Replace([string][char]0x2212, '-').Replace([string][char]0x2013, '-'); $s = $s.Trim() -replace '[^\d,\.\-\+]', ''; if ($s -eq '' -or $s -eq '-') { return $null }; $s = $s.Replace('+', ''); if ($s.Contains(',')) { $s = $s.Replace('.', '').Replace(',', '.') }; [double]::Parse($s, $inv) }
$relPath = Join-Path $root 'relatorio_aporte_mensal.md'
if (-not $SemRelatorio -and (Test-Path $relPath)) {
  $rel = [IO.File]::ReadAllLines($relPath, $utf8)
  $achados = @{}
  foreach ($ln in $rel) {
    if ($ln -notmatch '^\|\s*([A-Z]{4}\d{1,2})\s*\|') { continue }
    $t = $Matches[1]; $cols = @($ln.Trim().Trim('|').Split('|') | % { $_.Trim() }); $a = $byId[$t]; if (-not $a) { continue }
    if ($ACOES -contains $t -and $cols.Count -ge 10) {
      $v = $a.val; $achados[$t] = 1
      Near (ParseNum $cols[1]) $a.preco 0.0051 "relatorio $t : preco"
      Near (ParseNum $cols[2]) $v.dcf 0.0051 "relatorio $t : valor justo"
      Near (ParseNum $cols[3]) $v.precoMaxCompra 0.0051 "relatorio $t : max. compra"
      Near (ParseNum $cols[4]) $v.bazin 0.0051 "relatorio $t : Bazin"
      Near (ParseNum $cols[5]) $v.graham 0.0051 "relatorio $t : Graham"
      Near (ParseNum $cols[7]) $v.margem 0.051 "relatorio $t : margem"
      Near (ParseNum $cols[8]) $a.nota 0.0501 "relatorio $t : nota"
      Chk (($cols[9] -replace '[\*\s]', '') -eq (([string]$v.veredito) -replace '[\*\s]', '') -or ($cols[9] -match [regex]::Escape(([string]$v.veredito -split ' ')[0]))) "relatorio $t : veredito '$($cols[9])' difere do JSON '$($v.veredito)'"
      if ($cols.Count -ge 12) { }
    } elseif ($FIIS -contains $t -and $cols.Count -ge 10) {
      $v = $a.val; $achados[$t] = 1
      Near (ParseNum $cols[1]) $a.preco 0.0051 "relatorio $t : preco"
      Near (ParseNum $cols[2]) $v.dcf 0.0051 "relatorio $t : valor justo"
      Near (ParseNum $cols[3]) $v.precoMaxCompra 0.0051 "relatorio $t : max. compra"
      Near (ParseNum $cols[4]) $v.dyRec 0.051 "relatorio $t : DY recorrente"
      Near (ParseNum $cols[5]) $v.pvp 0.0051 "relatorio $t : P/VP"
      Near (ParseNum $cols[6]) $v.cobertura 0.51 "relatorio $t : cobertura"
      Near (ParseNum $cols[7]) $v.margem 0.051 "relatorio $t : margem"
      Near ((ParseNum ($cols[8] -replace '/.*', ''))) $a.nota 0 "relatorio $t : nota"
    }
  }
  foreach ($t in ($ACOES + $FIIS)) { Chk ($achados.ContainsKey($t)) "relatorio sem linha de tabela para $t" }
  Chk ($rel -join "`n" -match 'Parecer do Advogado do Diabo') "relatorio sem a secao 'Parecer do Advogado do Diabo'"
  foreach ($u in $UNITS_PROIBIDAS) { Chk (-not (($rel -join "`n") -match "\|\s*$u\s*\|")) "relatorio lista a UNIT $u como ativo" }
}

# ---- tabelas canonicas (para o CIO colar no relatorio) ----
if ($Tabelas) {
  $nf = [Globalization.CultureInfo]'pt-BR'
  function N($x, $d = 2) { ([double]$x).ToString('N' + $d, $nf) }
  '### Acoes'; '| Ativo | Preco | Valor justo (DCF) | Max. compra | Bazin | Graham | Status | Margem | Nota | Veredito |'; '|---|---|---|---|---|---|---|---|---|---|'
  foreach ($r in $linhasAc) { '| {0} | {1} | {2} | {3} | {4} | {5} | {6} | {7}% | {8} | {9} |' -f $r.t, (N $r.preco), (N $r.dcf), (N $r.max), (N $r.bazin), (N $r.graham), $r.st, (N $r.mg 1), (N $r.nota 1), $r.ver }
  ''; '### FIIs'; '| Ativo | Preco | Valor justo | Max. compra | DY recorrente | P/VP | Cobertura | Margem | Nota | Veredito |'; '|---|---|---|---|---|---|---|---|---|---|'
  foreach ($r in $linhasFi) { '| {0} | {1} | {2} | {3} | {4}% | {5} | {6}% | {7}% | {8}/13 | {9} |' -f $r.t, (N $r.preco), (N $r.dcf), (N $r.max), (N $r.dyRec 1), (N $r.pvp), (N $r.cob 0), (N $r.mg 1), $r.nota, $r.ver }
  ''
}

# ---- resultado ----
''
"validar_dados: $nChecks verificacoes em 15 acoes + $(@($P.fiis).Count) FIIs (11 em custodia + radar com dados completos)"
if ($avisos.Count) { 'AVISOS (nao reprovam; o Advogado do Diabo deve tratar):'; $avisos | % { '  ! ' + $_ } }
if ($erros.Count -eq 0) { 'RESULTADO: ZERO DIVERGENCIAS'; exit 0 }
"RESULTADO: $($erros.Count) DIVERGENCIA(S)"
$erros | % { '  - ' + $_ }
exit 1
