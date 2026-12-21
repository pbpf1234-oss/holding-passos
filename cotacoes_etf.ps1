# Atualiza em premissas.json o preco-base dos ETFs (radarEtfs[] e outros[] classe etfs) a partir do Yahoo chart v8.
# Uso: powershell -NoProfile -ExecutionPolicy Bypass -File cotacoes_etf.ps1 [-Arquivo premissas.json]
# NAO roda valuation.ps1 e NAO faz commit. ASCII puro, PS 5.1.
param([string]$Arquivo = '')
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$raiz = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not $Arquivo) { $Arquivo = Join-Path $raiz 'premissas.json' }
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
$utf8 = New-Object System.Text.UTF8Encoding($false)

function Get-Yahoo([string]$sim) {
  foreach ($h in @('query1', 'query2', 'query2')) {
    try {
      $r = Invoke-RestMethod -UseBasicParsing -TimeoutSec 15 -Headers @{ 'User-Agent' = $ua } -Uri ("https://$h.finance.yahoo.com/v8/finance/chart/$sim" + '?range=5d&interval=1d')
      $m = $r.chart.result[0].meta
      $p = [double]$m.regularMarketPrice
      if ($p -gt 0) { return @{ p = $p; t = [DateTimeOffset]::FromUnixTimeSeconds([long]$m.regularMarketTime).UtcDateTime } }
    } catch { Start-Sleep -Seconds 2 }
  }
  return $null
}

$txt = [IO.File]::ReadAllText($Arquivo, $utf8)
$j = $txt | ConvertFrom-Json
$mud = @()
function Set-Prop($o, [string]$n, $v) {
  if ($o.PSObject.Properties[$n]) { $o.$n = $v } else { $o | Add-Member -NotePropertyName $n -NotePropertyValue $v }
}

foreach ($e in @($j.radarEtfs)) {
  $q = Get-Yahoo $e.ticker
  if (-not $q) { $mud += "FALHOU $($e.ticker) (radar): mantido $($e.preco)"; continue }
  $novo = [math]::Round($q.p, 2, [MidpointRounding]::AwayFromZero)
  $dt = $q.t.ToString('yyyy-MM-dd')
  $mud += "$($e.ticker) (radar): $($e.preco) -> $novo ($dt)"
  Set-Prop $e 'preco' $novo
  Set-Prop $e 'precoData' "$dt (Yahoo)"
}
foreach ($o in @($j.outros | Where-Object { $_.classe -eq 'etfs' })) {
  $sim = if ($o.moeda -eq 'BRL') { $o.ticker + '.SA' } else { $o.ticker }
  $q = Get-Yahoo $sim
  if (-not $q) { $mud += "FALHOU $($o.ticker) (carteira): mantido saldo $($o.saldo)"; continue }
  $novo = [math]::Round($q.p, 2, [MidpointRounding]::AwayFromZero)
  $dt = $q.t.ToString('yyyy-MM-dd')
  $saldo = [math]::Round([double]$o.qtd * $novo, 2, [MidpointRounding]::AwayFromZero)
  $mud += "$($o.ticker) (carteira): preco $novo, saldo $($o.saldo) -> $saldo ($dt)"
  Set-Prop $o 'saldo' $saldo
  if ($o.moeda -eq 'BRL') { Set-Prop $o 'preco' $novo }
  Set-Prop $o 'precoData' "$dt (Yahoo)"
}

$out = ($j | ConvertTo-Json -Depth 30)
# valida que o JSON gravado volta a ser lido antes de sobrescrever
$null = $out | ConvertFrom-Json
[IO.File]::WriteAllText($Arquivo, $out, $utf8)
Write-Output ("Arquivo: $Arquivo")
$mud | ForEach-Object { Write-Output $_ }
