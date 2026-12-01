# aplicar_pareceres.ps1 - Transcreve os dados dos pareceres (pareceres/dados_*.json) para premissas.json. NAO analisa nada.
# Uso: powershell -NoProfile -ExecutionPolicy Bypass -File aplicar_pareceres.ps1   (depois: valuation.ps1 e validar_dados.ps1)
# ASCII puro; os textos com acento vem dos arquivos JSON lidos como UTF-8.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$utf8 = New-Object Text.UTF8Encoding $false
function RJ($p) { [IO.File]::ReadAllText($p, $utf8) | ConvertFrom-Json }
function SetP($o, [string]$n, $v) { if ($o.PSObject.Properties.Name -contains $n) { $o.$n = $v } else { $o | Add-Member -NotePropertyName $n -NotePropertyValue $v } }
function DelP($o, [string]$n) { if ($o.PSObject.Properties.Name -contains $n) { $o.PSObject.Properties.Remove($n) } }

$P = RJ (Join-Path $root 'premissas.json')
$D3 = RJ (Join-Path $root 'pareceres\dados_03_acoes_fiis.json')
$D4 = RJ (Join-Path $root 'pareceres\dados_04_macro_rf.json')
$n = 0
foreach ($a in $P.acoes) {
  $d = $D3.acoes.($a.ticker); if (-not $d) { throw "parecer 03 sem a acao $($a.ticker)" }
  $lpa = if ($d.perfil -eq 'ciclica' -and $null -ne $d.lpaNormalizado) { [double]$d.lpaNormalizado } else { [double]$d.lpa }
  SetP $a 'lpa' $lpa; SetP $a 'vpa' ([double]$d.vpa); SetP $a 'dpa' ([double]$d.dpa)
  SetP $a 'roe5a' ([double]$d.roe5a); SetP $a 'ke' ([double]$d.ke); SetP $a 'gIni' ([double]$d.gIni); SetP $a 'g' ([double]$d.g); SetP $a 'perfil' $d.perfil
  DelP $a 'roe'
  $c = ([string]$d.cerrado15).ToCharArray(); if ($c.Count -ne 15) { throw "$($a.ticker): cerrado15 invalido" }
  $c[0] = if ([double]$d.roe5a -gt 0.15) { '1' } else { '0' }   # criterio 1 automatico
  SetP $a 'cerrado' (-join $c)
  if ($d.status) { SetP $a 'status' $d.status } else { DelP $a 'status' }
  $n++
}
foreach ($f in $P.fiis) {
  $d = $D3.fiis.($f.ticker); if (-not $d) { throw "parecer 03 sem o FII $($f.ticker)" }
  foreach ($k in 'vp', 'rec', 'naoRec', 'pago', 'vacancia', 'liquidezMi', 'ke', 'g') { SetP $f $k ([double]$d.$k) }
  SetP $f 'cri' $d.cri; SetP $f 'cerrado' $d.cerrado11
  if ($d.status) { SetP $f 'status' $d.status } else { DelP $f 'status' }
  $n++
}
SetP $P.politicaRF 'ipcaLongoAtual' ([double]$D4.politicaRF.ipcaLongoAtual)
SetP $P.politicaRF 'fonteTaxa' $D4.politicaRF.fonteTaxa
$json = $P | ConvertTo-Json -Depth 12
[IO.File]::WriteAllText((Join-Path $root 'premissas.json'), $json, $utf8)
"premissas.json atualizado: $n ativos"
