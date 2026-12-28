# aplicar_pareceres.ps1 - Transcreve os dados dos pareceres dos cards 02-05 (ultimo bloco ```json de cada pareceres/parecer_*.md) para premissas.json.
# O CEO NAO analisa: so transcreve. Dado ausente/nulo no parecer => mantem o valor anterior (regra "sem fonte, nao muda").
# Uso: powershell -NoProfile -ExecutionPolicy Bypass -File aplicar_pareceres.ps1   (depois: valuation.ps1 e validar_dados.ps1)
# ASCII puro; os textos com acento vem dos arquivos lidos como UTF-8.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$utf8 = New-Object Text.UTF8Encoding $false
function RJ($p) { [IO.File]::ReadAllText($p, $utf8) | ConvertFrom-Json }
function SetP($o, [string]$n, $v) { if ($o.PSObject.Properties.Name -contains $n) { $o.$n = $v } else { $o | Add-Member -NotePropertyName $n -NotePropertyValue $v } }
function DelP($o, [string]$n) { if ($o.PSObject.Properties.Name -contains $n) { $o.PSObject.Properties.Remove($n) } }
function Has($o, [string]$n) { return ($o -and $o.PSObject.Properties.Name -contains $n -and $null -ne $o.$n -and "$($o.$n)" -ne '') }
function ParecerJson([string]$arq) {
  $t = [IO.File]::ReadAllText((Join-Path $root ('pareceres\' + $arq)), $utf8)
  $m = [regex]::Matches($t, '(?s)```json\s*(.*?)```')
  if (-not $m.Count) { throw "$arq sem bloco json" }
  return ($m[$m.Count - 1].Groups[1].Value | ConvertFrom-Json)
}

# status: o mais restritivo entre os cards 02 e 03 vale (fail-closed); ausente = nao muda
function NormSt($s) { $s = [string]$s; if (-not $s) { return $null }; if ($s -match '^Quar') { return 'Quarentena' }; if ($s -match '^Perda') { return 'Perda de Fundamento ' + [char]0x2014 + ' Avaliar Venda' }; return 'Saud' + [char]0xE1 + 'vel' }
function MaisRestrito($x, $y) { $o = @{ 'Quarentena' = 1 }; $rk = { param($s) if (-not $s) { 0 } elseif ($s -match '^Perda') { 3 } elseif ($s -match '^Quar') { 2 } else { 1 } }; if ((& $rk $x) -ge (& $rk $y)) { return $x } else { return $y } }
$P = RJ (Join-Path $root 'premissas.json')
$D2 = ParecerJson 'parecer_02_qualitativo.md'
$D3 = ParecerJson 'parecer_03_valuation.md'
$D4 = ParecerJson 'parecer_04_fiis.md'
$D5 = ParecerJson 'parecer_05_macro.md'
$n = 0
foreach ($a in $P.acoes) {
  $d = $D3.acoes.($a.ticker); if (-not $d) { throw "parecer 03 sem a acao $($a.ticker)" }
  $q = $D2.acoes.($a.ticker); if (-not $q) { throw "parecer 02 sem a acao $($a.ticker)" }
  # ciclicas: usa o MENOR entre LPA reportado e normalizado (normalizar PARA CIMA nao e conservador - Advogado do Diabo, 03/12/2026)
  $lpa = if ($d.perfil -eq 'ciclica' -and $null -ne $d.lpaNormalizado) { [math]::Min([double]$d.lpa, [double]$d.lpaNormalizado) } else { [double]$d.lpa }
  SetP $a 'lpa' $lpa; SetP $a 'vpa' ([double]$d.vpa); SetP $a 'dpa' ([double]$d.dpa)
  SetP $a 'roe5a' ([double]$d.roe5a); SetP $a 'ke' ([double]$d.ke); SetP $a 'gIni' ([double]$d.gIni); SetP $a 'g' ([double]$d.g); SetP $a 'perfil' $d.perfil
  SetP $a 'fontes' ([string]$d.fontes); SetP $a 'naoConfirmado' ([bool](([string]$d.fontes) -match 'N.O CONFIRMADO'))
  if ((Has $d 'preco') -and [double]$d.preco -gt 0) { SetP $a 'preco' ([double]$d.preco) }
  if (Has $d 'magicaScore') { SetP $a 'magicaScore' ([double]$d.magicaScore) }
  if (Has $d 'magicaRank') { SetP $a 'magicaRank' ([int]$d.magicaRank) }
  DelP $a 'roe'
  # Card 02 e o dono do Diagrama do Cerrado e da nota Buffett
  $c = ([string]$q.cerrado15).ToCharArray(); if ($c.Count -ne 15) { throw "$($a.ticker): cerrado15 invalido (card 02)" }
  $c[0] = if ([double]$d.roe5a -gt 0.15) { '1' } else { '0' }   # criterio 1 automatico
  SetP $a 'cerrado' (-join $c)
  SetP $a 'notaBuffett' ([double]$q.notaBuffett); SetP $a 'moatClasse' ([string]$q.moatClasse); SetP $a 'buffett' $q.buffett
  if (Has $q 'subsetor') { SetP $a 'subsetor' ([string]$q.subsetor) }
  SetP $a 'recomendacaoQual' ([string]$q.recomendacao); SetP $a 'porqueQual' ([string]$q.porque)
  $s3 = NormSt $d.status; $s2 = NormSt $q.statusSugerido; $sx = if ($s3 -or $s2) { MaisRestrito $s3 $s2 } else { $null }; if ($sx) { SetP $a 'status' $sx }
  $n++
}
$oldR = @{}; foreach ($r0 in @($P.radarFiis)) { if ($r0) { $oldR[$r0.ticker] = $r0 } }   # campos de decisao do CEO sobrevivem a nova rodada
$radar = @(); $novos = @(); $custodia = @($P.fiis | ForEach-Object { $_.ticker })
foreach ($pr in $D4.fiis.PSObject.Properties) {
  $tk = $pr.Name; $d = $pr.Value
  if ($custodia -contains $tk) {
    $f = $P.fiis | Where-Object { $_.ticker -eq $tk }
    foreach ($k in 'vp', 'rec', 'naoRec', 'pago', 'vacancia', 'liquidezMi', 'ke', 'g') { if (Has $d $k) { SetP $f $k ([double]$d.$k) } }
    if ((Has $d 'preco') -and [double]$d.preco -gt 0) { SetP $f 'preco' ([double]$d.preco) }
    if (Has $d 'cri') { SetP $f 'cri' $d.cri }
    if ((Has $d 'cerrado11') -and ([string]$d.cerrado11).Length -eq 11) { SetP $f 'cerrado' $d.cerrado11 }
    if (Has $d 'indexador') { SetP $f 'indexador' $d.indexador }
    if (Has $d 'wault') { SetP $f 'wault' ([double]$d.wault) }
    SetP $f 'recomendacaoQual' ([string]$d.recomendacao); SetP $f 'porqueQual' ([string]$d.porque)
    $s4 = NormSt $d.status; if ($s4) { SetP $f 'status' $s4 }
    if (Has $d 'precoData') { SetP $f 'precoData' ([string]$d.precoData) }
    $n++
  } elseif ((Has $d 'vp') -and (Has $d 'rec') -and (Has $d 'pago') -and (Has $d 'preco') -and (Has $d 'ke') -and (Has $d 'g') -and ((Has $d 'cerrado11') -and ([string]$d.cerrado11).Length -eq 11)) {
    # dados completos (card 04): o fundo de radar entra no motor como FII normal com qtd = 0 (nota, preco-teto, Gordon, cobertura, trava)
    $nz = { param($k) if (Has $d $k) { [double]$d.$k } else { 0.0 } }
    $st5 = NormSt $d.status
    $novos += [pscustomobject]@{
      ticker = $tk; nome = $d.nome; setor = $d.setor; tipo = $d.tipo; qtd = 0; pm = $null; preco = [double]$d.preco; precoData = [string]$d.precoData
      vp = [double]$d.vp; rec = [double]$d.rec; naoRec = (& $nz 'naoRec'); pago = [double]$d.pago; vacancia = (& $nz 'vacancia'); liquidezMi = (& $nz 'liquidezMi')
      ke = [double]$d.ke; g = [double]$d.g; cerrado = [string]$d.cerrado11; cri = $d.cri; indexador = $d.indexador; wault = $(if (Has $d 'wault') { [double]$d.wault } else { $null })
      status = $(if ($st5) { $st5 } else { 'Saud' + [char]0xE1 + 'vel' }); vetoAdvogado = $(if ($oldR[$tk]) { $oldR[$tk].vetoAdvogado } else { $null })
      tese = $d.porque; recomendacaoQual = [string]$d.recomendacao; porqueQual = [string]$d.porque
    }
    $n++
  } else {
    $radar += [pscustomobject]@{
      ticker = $tk; nome = $d.nome; setor = $d.setor; tipo = $d.tipo; indexador = $d.indexador
      preco = $null   # preco de agregador NAO vira base do Comite (Advogado do Diabo)
      vetoAdvogado = $(if ($oldR[$tk]) { $oldR[$tk].vetoAdvogado } else { $null }); pvpUltimoConhecido = $(if ($oldR[$tk]) { $oldR[$tk].pvpUltimoConhecido } else { $null }); pvpUltimoData = $(if ($oldR[$tk]) { $oldR[$tk].pvpUltimoData } else { $null }); pvpReal = $(if (Has $d 'pvpReal') { [double]$d.pvpReal } else { $null })
      trava = [bool]$d.trava; cri = $d.cri; porque = $d.porque; fontes = $d.fontes
    }
  }
}
if ($novos.Count) { SetP $P 'fiis' (@($P.fiis) + $novos) }
SetP $P 'radarFiis' $radar
SetP $P 'data' (Get-Date).ToString('yyyy-MM-dd')
foreach ($f in $P.fiis) { if (-not ($D4.fiis.PSObject.Properties.Name -contains $f.ticker)) { throw "parecer 04 sem dados do FII $($f.ticker)" } }
if ($null -ne $D5.politicaRF.ipcaLongoAtual -and [double]$D5.politicaRF.ipcaLongoAtual -gt 0) { SetP $P.politicaRF 'ipcaLongoAtual' ([double]$D5.politicaRF.ipcaLongoAtual) } else { Write-Host 'AVISO: parecer 05 sem ipcaLongoAtual - mantido o valor anterior' }   # dado nulo = mantem o anterior (Advogado 26/12/2026)
SetP $P.politicaRF 'fonteTaxa' $D5.politicaRF.fonteTaxa
# ETFs (dono, 21/12/2026): aporte so em GPUS11/GOLD11/MUND11 (B3, peso fixo por notaAUVP em premissas; o parecer NAO muda o peso); os do exterior sao referencia sem aporte
$info = @{ XLP = 'Consumer Staples Select Sector SPDR - defensivo (consumo basico EUA)'; VWO = 'Vanguard FTSE Emerging Markets - emergentes'; VEA = 'Vanguard FTSE Developed Markets - mundo desenvolvido ex-EUA'; IXC = 'iShares Global Energy - energia global'; IAU = 'iShares Gold Trust - ouro (hedge)' }
$rE = @(); $oldE = @{}; foreach ($e0 in @($P.radarEtfs)) { if ($e0) { $oldE[$e0.ticker] = $e0 } }
foreach ($pr in $D5.etfs.PSObject.Properties) {
  $tk = $pr.Name; $d = $pr.Value; $o = $P.outros | Where-Object { $_.ticker -eq $tk }
  if ($o) { if (Has $d 'score') { SetP $o 'score' ([double]$d.score) }; if (Has $d 'rank') { SetP $o 'rank' ([int]$d.rank) }; if (Has $d 'recomendacao') { SetP $o 'recomendacao' ([string]$d.recomendacao) }; if (Has $d 'porque') { SetP $o 'porque' ([string]$d.porque) }
    if (Has $d 'pesoAnticiclico') { SetP $o 'pesoAnticiclico' ([double]$d.pesoAnticiclico) }
    if ((Has $d 'preco') -and (Has $d 'precoData') -and [double]$d.preco -gt 0 -and [double]$o.qtd -gt 0) { SetP $o 'saldo' ([math]::Round([double]$o.qtd * [double]$d.preco, 2, [MidpointRounding]::AwayFromZero)); SetP $o 'precoData' ([string]$d.precoData) } }
  else { $rE += [pscustomobject]@{ ticker = $tk; nome = $tk; info = $info[$tk]; score = [double]$d.score; rank = [int]$d.rank; recomendacao = [string]$d.recomendacao; porque = [string]$d.porque; preco = $(if (Has $d 'preco') { [double]$d.preco } elseif ($oldE[$tk]) { $oldE[$tk].preco } else { $null }); precoData = $(if (Has $d 'precoData') { [string]$d.precoData } elseif ($oldE[$tk]) { $oldE[$tk].precoData } else { $null }); pesoAnticiclico = $(if (Has $d 'pesoAnticiclico') { [double]$d.pesoAnticiclico } else { $null }); vetoAdvogado = $(if ($oldE[$tk]) { $oldE[$tk].vetoAdvogado } else { $null }); limiteAporte = $(if ($oldE[$tk]) { $oldE[$tk].limiteAporte } else { $null }) } }
}
# ETFs que o parecer nao citou continuam no radar como referencia (sem aporte)
foreach ($k0 in $oldE.Keys) { if (-not ($D5.etfs.PSObject.Properties.Name -contains $k0) -and -not ($P.outros | Where-Object { $_.ticker -eq $k0 })) { $rE += $oldE[$k0] } }
SetP $P 'radarEtfs' $rE
# ---------------- CONSENSO HUMANIZADO (regra suprema 03/12/2026): o CEO so TRANSCREVE ----------------
# Consenso final = json do parecer 06 (contraponto construtivo, depois de ler 02-05). Sem consenso do 06 para o ativo => MEDIA das propostas dos cards 02-05.
# Quarentena (bloqueio total) so "quando o bicho pegou": se o 06 trouxe a chave 'quarentenas', ela e a unica fonte de Quarentena (listado = Quarentena; nao listado = Saudavel);
# 'Perda de Fundamento' vindo dos cards continua valendo. Vetos/limites antigos (logica de guilhotina) sao zerados: o peso vem do consenso.
$D6 = $null; try { $D6 = ParecerJson 'parecer_06_advogado.md' } catch { Write-Host 'AVISO: parecer 06 sem bloco json - consenso = media das propostas 02-05' }
function PropCons($tk) {
  $v = @(); $rs = @()
  foreach ($D in @($D2, $D3, $D4, $D5)) {
    foreach ($grp in 'acoes', 'fiis', 'etfs', 'tesouro', 'cripto') {
      $c = $null; if ($D.$grp -and $D.$grp.PSObject.Properties.Name -contains $tk) { $c = $D.$grp.$tk.consenso }
      if ($c -and $null -ne $c.tetoExposicaoPct) { $v += [double]$c.tetoExposicaoPct; if ($c.racional) { $rs += [string]$c.racional } }
    }
  }
  if (-not $v.Count) { return $null }
  $m = ($v | Measure-Object -Average).Average
  return [pscustomobject]@{ tetoExposicaoPct = [math]::Round($m, 2); risco = $(if ($m -ge 8) { 'baixo' } elseif ($m -ge 4) { 'temporario' } else { 'alto' }); racional = ($rs -join ' | '); divergencia = 'media das propostas dos cards 02-05 (sem consenso do 06 para este ativo)' }
}
function Cons($tk) {
  if ($D6 -and $D6.consenso -and ($D6.consenso.PSObject.Properties.Name -contains $tk)) {
    $c = $D6.consenso.$tk
    if ($null -ne $c.tetoExposicaoPct) { return [pscustomobject]@{ tetoExposicaoPct = [math]::Max(0.0, [math]::Min(10.0, [double]$c.tetoExposicaoPct)); risco = [string]$c.risco; racional = [string]$c.racional; divergencia = [string]$c.divergencia } }
  }
  return (PropCons $tk)
}
$todos = @(); $todos += @($P.acoes); $todos += @($P.fiis); $todos += @($P.radarFiis); $todos += @($P.radarEtfs); $todos += @($P.outros)
$semCons = @()
function CardPerda($tk) { foreach ($z in @($D2.acoes, $D3.acoes, $D4.fiis)) { if ($z -and ($z.PSObject.Properties.Name -contains $tk)) { foreach ($k in 'statusSugerido', 'status') { if (([string]$z.$tk.$k) -match '^Perda') { return $true } } } }; return $false }   # 'Perda de Fundamento' so se um card ATUAL pedir
foreach ($x in $todos) {
  if (-not $x) { continue }
  $key = if ($x.PSObject.Properties.Name -contains 'id' -and $x.id) { [string]$x.id } else { [string]$x.ticker }
  SetP $x 'vetoAdvogado' $null; DelP $x 'limiteAporte'; DelP $x 'travaQualidade'
  $c = Cons $key; if (-not $c -and $key -ne [string]$x.ticker) { $c = Cons ([string]$x.ticker) }
  if ($c) { SetP $x 'consenso' $c } else { $semCons += $key }
  if ($D6 -and ($D6.PSObject.Properties.Name -contains 'quarentenas') -and $x.PSObject.Properties.Name -contains 'status' -and -not (CardPerda ([string]$x.ticker))) {
    $motivoQ = $null; if ($D6.quarentenas -and ($D6.quarentenas.PSObject.Properties.Name -contains [string]$x.ticker)) { $motivoQ = [string]$D6.quarentenas.([string]$x.ticker) }
    $stQ = if ($motivoQ) { 'Quarentena' } else { 'Saud' + [char]0xE1 + 'vel' }; SetP $x 'status' $stQ
  }
}
if ($semCons.Count) { Write-Host ('AVISO: sem consenso (teto padrao 10%): ' + ($semCons -join ', ')) }
$ataTxt = $(if ($D6 -and $D6.ata) { [string]$D6.ata } else { '' })
$qList = $(if ($D6 -and $D6.quarentenas) { $D6.quarentenas } else { $null })
SetP $P 'comite' ([pscustomobject]@{ data = (Get-Date).ToString('yyyy-MM-dd'); regra = 'Consenso humanizado: bloqueio total so quando o bicho pegou; demais ativos com peso e teto de exposicao calibrados proporcionalmente ao risco'; ata = $ataTxt; quarentenas = $qList; ativosSemConsenso = $semCons })
$json = $P | ConvertTo-Json -Depth 12
if ($json.Length -lt 20000) { throw 'premissas.json gerado suspeito (pequeno demais) - abortando sem gravar' }
[IO.File]::WriteAllText((Join-Path $root 'premissas.json'), $json, $utf8)
"premissas.json atualizado: $n ativos em custodia, $($radar.Count) FIIs de radar, $($rE.Count) ETFs de radar"
