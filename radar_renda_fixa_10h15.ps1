# radar_renda_fixa_10h15.ps1 - Radar diario de Renda Fixa (Tesouro Direto + guia do mercado secundario BTG/AUVP)
# Roda todo dia util as 10h15 (Agendador de Tarefas; ver instalar_agendamento.ps1 / instalar_radar_rf.ps1).
# O que faz:
#   1. Baixa a base oficial de precos e taxas do Tesouro Direto (Tesouro Transparente) e pega o ultimo dia disponivel.
#   2. Le a Selic meta e o IPCA 12m (Banco Central, SGS 432 e 13522).
#   3. Classifica o cenario (Selic alta/baixa, curva prefixada, IPCA+ longo vs 6,5% da politica) e gera o guia
#      "O QUE PROCURAR AGORA NO MERCADO SECUNDARIO DO BTG/AUVP": indexador, prazo ideal e taxa minima a exigir.
#   4. Grava saida/radar_rf_AAAA-MM-DD.md e envia o alerta ao celular via ntfy.
# Uso manual: powershell -NoProfile -ExecutionPolicy Bypass -File radar_renda_fixa_10h15.ps1 [-SemNtfy]
# ASCII puro (PowerShell 5.1). Nao faz commit e nao compra nada: so orienta.
param([switch]$SemNtfy)
$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root
$inv = [Globalization.CultureInfo]::InvariantCulture
$utf8 = New-Object Text.UTF8Encoding $false
[Console]::OutputEncoding = $utf8; $OutputEncoding = $utf8
$TOPIC = 'https://ntfy.sh/'; $TOPIC_NAME = 'holding-paulo-passos-9842'; $APP = 'https://pbpf1234-oss.github.io/holding-passos/'
New-Item -ItemType Directory -Force (Join-Path $root 'saida') | Out-Null
New-Item -ItemType Directory -Force (Join-Path $root 'logs') | Out-Null
$hoje = Get-Date
$log = Join-Path $root ('logs\radar_rf_' + $hoje.ToString('yyyy-MM-dd') + '.log')
function Log($m) { $l = (Get-Date).ToString('HH:mm:ss') + ' ' + $m; Add-Content -Path $log -Value $l -Encoding UTF8; Write-Host $l }
function Send-Ntfy([string]$title, [string]$msg, [int]$prio = 3, [string[]]$tags = @('bank')) {
  $body = [ordered]@{ topic = $TOPIC_NAME; title = $title; message = $msg; priority = $prio; tags = $tags; click = $APP } | ConvertTo-Json -Depth 3
  try { Invoke-RestMethod -Uri $TOPIC -Method Post -ContentType 'application/json; charset=utf-8' -Body $utf8.GetBytes($body) | Out-Null; Log 'ntfy enviado' }
  catch { Log ('ntfy falhou: ' + $_.Exception.Message) }
}
function F2([double]$v) { $v.ToString('N2', [Globalization.CultureInfo]'pt-BR') }

if (@('Saturday', 'Sunday') -contains $hoje.DayOfWeek.ToString()) { Log 'Fim de semana - nada a fazer.'; exit 0 }

# ---------- PATH explicito (Agendador roda com PATH reduzido) ----------
$envPath = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
$env:Path = (($envPath -split ';') + ($env:Path -split ';') | Where-Object { $_ } | Select-Object -Unique) -join ';'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

# ---------- 1. Banco Central: Selic meta e IPCA 12m ----------
function Get-Sgs([int]$serie) {
  try { $r = Invoke-RestMethod -TimeoutSec 30 -Uri ("https://api.bcb.gov.br/dados/serie/bcdata.sgs.$serie/dados/ultimos/1?formato=json"); return @{ valor = [double]::Parse(([string]$r[0].valor), $inv); data = [string]$r[0].data } }
  catch { Log ("SGS $serie falhou: " + $_.Exception.Message); return $null }
}
$selic = Get-Sgs 432
$ipca12 = Get-Sgs 13522

# ---------- 2. Tesouro Direto: ultima cotacao disponivel ----------
$csvUrl = 'https://www.tesourotransparente.gov.br/ckan/dataset/df56aa42-484a-4a59-8184-7676580c81e3/resource/796d2059-14e9-44e3-80c9-2d9e30b405c1/download/PrecoTaxaTesouroDireto.csv'
$csv = Join-Path $root 'saida\tesouro_base.csv'
try { Invoke-WebRequest -UseBasicParsing -TimeoutSec 180 -Uri $csvUrl -OutFile $csv; Log ('CSV Tesouro baixado: ' + [int]((Get-Item $csv).Length / 1MB) + ' MB') }
catch { Log ('download do Tesouro falhou: ' + $_.Exception.Message) }
if (-not (Test-Path $csv)) { Send-Ntfy 'Radar RF 10h15 - falhou' 'Nao consegui baixar as taxas do Tesouro Direto (Tesouro Transparente). Confira manualmente no app do BTG.' 4 @('warning'); exit 1 }

# colunas: Tipo Titulo;Data Vencimento;Data Base;Taxa Compra Manha;Taxa Venda Manha;PU Compra Manha;PU Venda Manha;PU Base Manha
$best = @{}   # chave tipo|venc -> @{ key = yyyymmdd; ... }
$maxKey = 0
foreach ($ln in [IO.File]::ReadLines($csv, [Text.Encoding]::GetEncoding(28591))) {
  $c = $ln.Split(';'); if ($c.Count -lt 5 -or $c[2].Length -ne 10) { continue }
  $k = [int]($c[2].Substring(6, 4) + $c[2].Substring(3, 2) + $c[2].Substring(0, 2))
  if ($k -lt ($maxKey - 7)) { continue }          # so interessa o ultimo dia (folga de 7 para feriados)
  if ($k -gt $maxKey) { $maxKey = $k }
  $kk = $c[0] + '|' + $c[1]
  if (-not $best.ContainsKey($kk) -or $best[$kk].key -lt $k) { $best[$kk] = @{ key = $k; tipo = $c[0]; venc = $c[1]; taxa = $c[3]; pu = $c[5] } }
}
$rows = @($best.Values | Where-Object { $_.key -eq $maxKey })
if (-not $rows.Count) { Send-Ntfy 'Radar RF 10h15 - falhou' 'Base do Tesouro sem linhas validas.' 4 @('warning'); exit 1 }
$dataBase = [datetime]::ParseExact([string]$maxKey, 'yyyyMMdd', $inv)
$atraso = [int](($hoje.Date - $dataBase.Date).TotalDays)
function Pick([string]$tipo) {
  $x = @($rows | Where-Object { $_.tipo -eq $tipo } | ForEach-Object {
      $v = [datetime]::ParseExact($_.venc, 'dd/MM/yyyy', $inv); $t = $null
      try { $t = [double]::Parse($_.taxa.Replace(',', '.'), $inv) } catch { }
      if ($null -ne $t) { [pscustomobject]@{ tipo = $_.tipo; venc = $v; taxa = $t; anos = [math]::Round(($v - $dataBase).TotalDays / 365.25, 1) } } } | Sort-Object venc)
  return $x
}
$ipca = Pick 'Tesouro IPCA+'; $ipcaJ = Pick 'Tesouro IPCA+ com Juros Semestrais'
$pre = Pick 'Tesouro Prefixado'; $preJ = Pick 'Tesouro Prefixado com Juros Semestrais'; $sel = Pick 'Tesouro Selic'
$ipcaAll = @($ipca + $ipcaJ | Sort-Object venc); $preAll = @($pre + $preJ | Sort-Object venc)
$ipcaLongo = ($ipcaAll | Where-Object { $_.anos -ge 15 -and $_.anos -le 25 } | Sort-Object { [math]::Abs($_.anos - 19) } | Select-Object -First 1)   # referencia da politica: IPCA+ ~2045
if (-not $ipcaLongo) { $ipcaLongo = $ipcaAll | Select-Object -Last 1 }
$ipca2032 = $ipcaAll | Where-Object { $_.venc.Year -le 2035 -and $_.venc.Year -ge 2031 } | Select-Object -First 1
$preLongo = $preAll | Select-Object -Last 1
$preMedio = $preAll | Where-Object { $_.anos -ge 4 } | Select-Object -First 1
$selicMeta = if ($selic) { $selic.valor } else { $null }
if ($null -eq $selicMeta -or $null -eq $ipcaLongo -or $null -eq $preLongo) { Send-Ntfy 'Radar RF 10h15 - dados incompletos' 'Faltou Selic, IPCA+ ou Prefixado. Veja logs\radar_rf no PC.' 4 @('warning'); exit 2 }

# ---------- 3. Cenario e regras da politica (01_POLICY.md secao 3) ----------
$selicAlta = ($selicMeta -ge 11.0); $selicBaixa = ($selicMeta -le 9.0)
$spreadPre = $preLongo.taxa - $selicMeta                          # inclinacao da curva prefixada (longo - Selic)
$curva = if ($spreadPre -ge 0.5) { 'ABERTA (pre longo acima da Selic)' } elseif ($spreadPre -le -1.0) { 'INVERTIDA (pre longo abaixo da Selic)' } else { 'PLANA' }
$realIpca = $ipcaLongo.taxa
$irTesouro = 0.15     # IR regressivo do Tesouro acima de 720 dias; LCI/LCA sao isentas para pessoa fisica

# taxas minimas a exigir no secundario (FGC cobre R$ 250 mil por CPF por instituicao; use so emissor dentro do limite)
$premioGrande = 0.30; $premioMedio = 1.00    # pp acima da taxa de referencia do Tesouro: banco grande / banco medio com FGC
$linhas = New-Object System.Collections.ArrayList
function Add-L([string]$s) { [void]$linhas.Add($s) }

if ($selicAlta -and $realIpca -ge 6.5) {
  $modo = 'TRAVAR TAXA REAL LONGA'
  $idx = 'IPCA+ (NTN-B longa)'; $prazo = '2035 a 2045 (8 a 19 anos)'
  $refTaxa = $realIpca
  $minGrande = $refTaxa + $premioGrande; $minMedio = $refTaxa + $premioMedio
  $acao = ('Selic ' + (F2 $selicMeta) + '% (alta) e IPCA+ longo ' + (F2 $realIpca) + '% >= 6,5%: a politica manda TRAVAR taxa real longa. Prioridade: Tesouro IPCA+ ' + $ipcaLongo.venc.Year + '.')
} elseif ($selicAlta -and $preLongo.taxa -ge ($selicMeta - 1.0) -and $preLongo.taxa -ge 12.5) {
  $modo = 'TRAVAR PREFIXADO LONGO COM TAXA GORDA'
  $idx = 'Prefixado'; $prazo = '2031 a ' + $preLongo.venc.Year
  $refTaxa = $preLongo.taxa; $minGrande = $refTaxa + $premioGrande; $minMedio = $refTaxa + $premioMedio
  $acao = ('Selic ' + (F2 $selicMeta) + '% (alta) com pre longo a ' + (F2 $preLongo.taxa) + '%: travar prefixado longo colhe a queda de juros na virada do ciclo. IPCA+ longo (' + (F2 $realIpca) + '%) abaixo de 6,5% nao dispara a regra real.')
} elseif ($selicBaixa) {
  $modo = 'BUSCAR CDI+ / %CDI ALTO'
  $idx = '%CDI (pos-fixado) ou CDI+'; $prazo = '2 a 4 anos (liquidez no secundario)'
  $refTaxa = $selicMeta; $minGrande = 105; $minMedio = 112
  $acao = ('Selic ' + (F2 $selicMeta) + '% (baixa): travar taxa longa paga pouco. Procure credito bancario com FGC pagando %CDI alto no secundario.')
} else {
  $modo = 'NEUTRO: IPCA+ MEDIO + POS-FIXADO PARA CAIXA'
  $idx = 'IPCA+ medio ou %CDI'; $prazo = '2032 (' + $ipca2032.anos + ' anos) ou CDB/LCA ate 3 anos'
  $refTaxa = if ($ipca2032) { $ipca2032.taxa } else { $realIpca }; $minGrande = $refTaxa + $premioGrande; $minMedio = $refTaxa + $premioMedio
  $acao = ('Selic ' + (F2 $selicMeta) + '%, IPCA+ longo ' + (F2 $realIpca) + '% (abaixo de 6,5%) e pre ' + (F2 $preLongo.taxa) + '%: sem gatilho de travamento. Mantenha RF no que ja tem e use pos-fixado como municao.')
}

$isento = [math]::Round($refTaxa * (1 - $irTesouro), 2)
Add-L ('# Radar de Renda Fixa - ' + $hoje.ToString('dd/MM/yyyy HH:mm'))
Add-L ''
Add-L ('Base do Tesouro Direto: ' + $dataBase.ToString('dd/MM/yyyy') + $(if ($atraso -gt 1) { ' (ATENCAO: base com ' + $atraso + ' dias de defasagem; confira no app do BTG antes de operar)' } else { '' }) + ' | Selic meta ' + (F2 $selicMeta) + '% a.a. (BCB ' + $selic.data + ')' + $(if ($ipca12) { ' | IPCA 12m ' + (F2 $ipca12.valor) + '% (' + $ipca12.data + ')' } else { '' }))
Add-L ''
Add-L '## Taxas do Tesouro hoje (compra)'
Add-L ('- IPCA+ longo (' + $ipcaLongo.venc.ToString('MM/yyyy') + '): IPCA + ' + (F2 $ipcaLongo.taxa) + '%' + $(if ($ipca2032) { ' | IPCA+ ' + $ipca2032.venc.ToString('MM/yyyy') + ': IPCA + ' + (F2 $ipca2032.taxa) + '%' } else { '' }))
Add-L ('- Prefixado longo (' + $preLongo.venc.ToString('MM/yyyy') + '): ' + (F2 $preLongo.taxa) + '% a.a.' + $(if ($preMedio) { ' | Prefixado ' + $preMedio.venc.ToString('MM/yyyy') + ': ' + (F2 $preMedio.taxa) + '%' } else { '' }))
Add-L ('- Curva prefixada: ' + $curva + ' (pre longo - Selic = ' + (F2 $spreadPre) + ' pp)')
Add-L ''
Add-L ('## Regra da politica: ' + $modo)
Add-L $acao
Add-L ''
Add-L '## O QUE PROCURAR AGORA NO MERCADO SECUNDARIO DO BTG / AUVP'
Add-L ('- Indexador: ' + $idx)
Add-L ('- Prazo ideal: ' + $prazo)
if ($selicBaixa) {
  Add-L ('- Taxa minima a exigir: CDB de banco grande >= ' + $minGrande + '% do CDI; banco medio (FGC) >= ' + $minMedio + '% do CDI; LCI/LCA (isentas) >= 92% do CDI.')
} else {
  Add-L ('- Taxa minima a exigir (bruta, CDB/titulo bancario com FGC): banco grande >= ' + (F2 $minGrande) + '% ' + $(if ($idx -like 'IPCA*') { '(IPCA + taxa)' } else { 'a.a.' }) + '; banco medio >= ' + (F2 $minMedio) + '%. Abaixo disso o Tesouro vence com folga: compre o Tesouro.')
  Add-L ('- Isentos (LCI/LCA/debenture incentivada): para bater o Tesouro de referencia (' + (F2 $refTaxa) + '% bruto) com IR de 15% o isento precisa pagar >= ' + (F2 $isento) + '% liquido; exija esse piso + 0,30 pp pelo risco do emissor.')
}
Add-L '- Seguranca: so emissor com FGC (limite R$ 250 mil por CPF por instituicao e R$ 1 milhao em 4 anos); conferir se o titulo tem liquidez diaria no secundario e o spread de compra/venda.'
Add-L '- Se a taxa do secundario nao chegar nesses minimos, NAO force: o aporte espera (caixa e municao). Rebalanceamento so por aporte.'
Add-L ''
Add-L 'Aviso: orientacao automatica baseada na base oficial do Tesouro e em regras da politica da holding; nao e recomendacao individual. Confirme taxa e preco no BTG antes de enviar a ordem.'
$md = ($linhas -join "`r`n")
$arq = Join-Path $root ('saida\radar_rf_' + $hoje.ToString('yyyy-MM-dd') + '.md')
[IO.File]::WriteAllText($arq, $md, $utf8)
Log ('Relatorio gravado: ' + $arq)

# ---------- 4. ntfy (resumo curto; nada sensivel) ----------
$msg = $modo + "`n" +
  'Tesouro ' + $dataBase.ToString('dd/MM') + ': IPCA+ ' + $ipcaLongo.venc.Year + ' = ' + (F2 $ipcaLongo.taxa) + '% | Pre ' + $preLongo.venc.Year + ' = ' + (F2 $preLongo.taxa) + '% | Selic ' + (F2 $selicMeta) + '%' + "`n" +
  'BTG/AUVP secundario: procure ' + $idx + ', prazo ' + $prazo + "`n" +
  $(if ($selicBaixa) { 'Minimo: ' + $minGrande + '% CDI (grande) / ' + $minMedio + '% CDI (medio, FGC)' } else { 'Minimo: ' + (F2 $minGrande) + '% (banco grande) / ' + (F2 $minMedio) + '% (medio, FGC). Abaixo disso, compre o Tesouro.' }) +
  $(if ($atraso -gt 1) { "`nATENCAO: base do Tesouro de " + $dataBase.ToString('dd/MM') + ' (defasada).' } else { '' })
if (-not $SemNtfy) { Send-Ntfy ('Radar RF 10h15 ' + $hoje.ToString('dd/MM')) $msg 3 @('bank', 'chart_with_upwards_trend') } else { Write-Host $md }
Log 'Fim'
