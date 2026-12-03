# orquestrador_maestri.ps1 - O 01. CEO despacha ordens aos cards do Maestri e audita (NAO faz analise).
#   -Fase status     lista os pareceres e se estao completos
#   -Fase despachar  envia, em paralelo, a ordem aos cards (padrao 02, 03, 04, 05); cada card grava seu parecer em pareceres/
#   -Fase auditar    exige os pareceres 02-05; aciona o 06 ADVOGADO DO DIABO & AUDITORIA e roda o validar_dados.ps1
#   -Fase publicar   so publica (git add/commit/push + ntfy) se pareceres 02-06 estiverem completos e o validador der ZERO divergencias
# Uso: powershell -NoProfile -ExecutionPolicy Bypass -File orquestrador_maestri.ps1 -Fase despachar [-Cards 02,03] [-Modo mensal|diario] [-TimeoutMin 20]
# Requer rodar DENTRO do terminal do card 01 (CEO) (usa MAESTRI_PIPE). Sem Maestri => exit 10 (usar o fallback: ferramenta Agent).
# ASCII puro (PowerShell 5.1). Caminhos com barra normal: barra invertida dentro do JSON do --batch quebra o parser do maestri.
param(
  [ValidateSet('status', 'despachar', 'auditar', 'publicar')][string]$Fase = 'status',
  [ValidateSet('mensal', 'diario')][string]$Modo = 'mensal',
  [string[]]$Cards = @('02', '03', '04', '05'),
  [int]$TimeoutMin = 20
)
$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$rootF = $root.Replace('\', '/')
$pdir = Join-Path $root 'pareceres'
New-Item -ItemType Directory -Force $pdir | Out-Null
$utf8 = New-Object Text.UTF8Encoding $false
$FIM = '## FIM DO PARECER'
$D = [string][char]0x2014   # travessao dos nomes dos cards no canvas do Maestri
$CARD = @{
  '02' = @{ nome = "02. MESA ACOES $D QUALITATIVO (BUFFETT & CERRADO)"; ordem = 'prompts/ordem_02_qualitativo.md'; parecer = 'parecer_02_qualitativo.md' }
  '03' = @{ nome = "03. MESA ACOES $D VALUATION & QUANT";               ordem = 'prompts/ordem_03_valuation.md';    parecer = 'parecer_03_valuation.md' }
  '04' = @{ nome = '04. MESA FIIS (PAPEL & TIJOLO)';                    ordem = 'prompts/ordem_04_fiis.md';         parecer = 'parecer_04_fiis.md' }
  '05' = @{ nome = '05. MESA MACRO & EXTERIOR';                         ordem = 'prompts/ordem_05_macro.md';        parecer = 'parecer_05_macro.md' }
  '06' = @{ nome = '06. ADVOGADO DO DIABO & AUDITORIA';                 ordem = 'prompts/ordem_06_advogado.md';     parecer = 'parecer_06_advogado.md' }
}
function Say($m) { Write-Host ((Get-Date).ToString('HH:mm:ss') + ' ' + $m) }

function Get-Maestri {
  $m = $env:MAESTRI_CLI
  if ($m -and (Test-Path $m)) { return $m }
  $c = Get-Command maestri -ErrorAction SilentlyContinue
  if ($c) { return $c.Source }
  return $null
}
function Get-Git {
  $c = Get-Command git -ErrorAction SilentlyContinue
  if ($c) { return $c.Source }
  $g = Join-Path $env:LOCALAPPDATA 'Programs\MinGit\cmd\git.exe'
  if (Test-Path $g) { return $g }
  return $null
}
function JStr([string]$s) { '"' + $s.Replace('\', '\\').Replace('"', '\"').Replace("`r", '').Replace("`n", '\n').Replace("`t", '\t') + '"' }

# Envia {nome-do-card: prompt} em paralelo; devolve a saida bruta (JSON). Respeita o timeout sem reenviar a ordem.
function Send-Batch($map, [string]$mx) {
  $parts = @(); foreach ($k in $map.Keys) { $parts += ((JStr $k) + ': ' + (JStr $map[$k])) }
  $json = '{' + ($parts -join ', ') + '}'
  $arg = $json.Replace('"', '\"')
  $job = Start-Job -ScriptBlock { param($x, $a) & $x ask --batch $a 2>&1 | Out-String } -ArgumentList $mx, $arg
  if (-not (Wait-Job $job -Timeout ($TimeoutMin * 60))) {
    Say "TIMEOUT de $TimeoutMin min. NAO reenvie a ordem: use 'maestri check ""<card>""' e rode -Fase status."
    Stop-Job $job; Remove-Job $job -Force; return $null
  }
  $out = Receive-Job $job; Remove-Job $job -Force; return $out
}

function Test-Parecer([string]$file, $since) {
  $p = Join-Path $pdir $file
  if (-not (Test-Path $p)) { return @{ ok = $false; why = 'nao existe' } }
  $fi = Get-Item $p
  if ($since -and $fi.LastWriteTime -lt $since) { return @{ ok = $false; why = 'antigo (anterior ao despacho)' } }
  $ls = @([IO.File]::ReadAllLines($p, $utf8) | Where-Object { $_.Trim() -ne '' })
  if ($ls.Count -lt 5) { return @{ ok = $false; why = 'vazio/curto' } }
  if ($ls[$ls.Count - 1].Trim() -ne $FIM) { return @{ ok = $false; why = "sem a ultima linha $FIM (incompleto)" } }
  return @{ ok = $true; why = 'ok'; hora = $fi.LastWriteTime }
}
function Get-Inicio { $f = Join-Path $pdir '.inicio'; if (Test-Path $f) { return [datetime]::Parse((Get-Content $f -Raw).Trim()) } return $null }

function Dispatch([string[]]$ids, [string]$mx) {
  $map = [ordered]@{}
  foreach ($n in $ids) {
    $c = $CARD[$n]
    $map[$c.nome] = "ORDEM DO CEO ($Modo). Leia e execute integralmente o arquivo $rootF/$($c.ordem) . Grave seu parecer em $rootF/pareceres/$($c.parecer) (a ultima linha do arquivo deve ser exatamente: $FIM). Trabalhe somente neste card; nao edite premissas.json, carteira_dados.json nem relatorio_aporte_mensal.md. Ao terminar responda apenas: PARECER-GRAVADO $n"
  }
  Say ('Despachando em paralelo para: ' + (($ids | ForEach-Object { $CARD[$_].nome }) -join ' | '))
  return (Send-Batch $map $mx)
}
function Check-Cards([string[]]$ids, [string]$mx) {
  $l = (& $mx list 2>&1 | Out-String)
  $nz = { param($t) [regex]::Replace([string]$t, '[^\x20-\x7E]+', '?') }   # travessao/codificacao: compara so o ASCII
  $lN = & $nz $l
  $falta = @($ids | Where-Object { $lN -notmatch ('(?m)^\s*-\s*"?' + [regex]::Escape((& $nz $CARD[$_].nome))) -and $lN -notmatch [regex]::Escape((& $nz $CARD[$_].nome)) })
  if ($falta.Count) { Say ('Cards nao conectados ao 01: ' + (($falta | ForEach-Object { $CARD[$_].nome }) -join ', ')); return $false }
  return $true
}

# ---------------------------------------------------------------- fases
if ($Fase -eq 'status') {
  $ini = Get-Inicio; Say ('Despacho em: ' + $(if ($ini) { $ini } else { '(nenhum)' }))
  foreach ($n in '02', '03', '04', '05', '06') { $r = Test-Parecer $CARD[$n].parecer $null; Say ("{0} {1,-34} {2} {3}" -f $n, $CARD[$n].parecer, $(if ($r.ok) { 'COMPLETO' } else { 'PENDENTE' }), $(if ($r.ok) { $r.hora } else { $r.why })) }
  exit 0
}

$mx = Get-Maestri
if (-not $mx -and $Fase -ne 'publicar') { Say 'Maestri CLI indisponivel neste terminal. Fallback: despachar via ferramenta Agent (ver CLAUDE.md).'; exit 10 }

if ($Fase -eq 'despachar') {
  if (-not (Check-Cards $Cards $mx)) { exit 11 }
  $since = Get-Date
  $arq = Join-Path $pdir 'arquivo'; New-Item -ItemType Directory -Force $arq | Out-Null
  foreach ($n in $Cards) { $p = Join-Path $pdir $CARD[$n].parecer; if (Test-Path $p) { Move-Item $p (Join-Path $arq ($since.ToString('yyyyMMdd-HHmmss') + '_' + $CARD[$n].parecer)) -Force } }
  # despacho parcial (ex.: so o 02) NAO reinicia o relogio da rodada; so um despacho completo (3+ cards) ou a primeira vez
  if ($Cards.Count -ge 3 -or -not (Test-Path (Join-Path $pdir '.inicio'))) { [IO.File]::WriteAllText((Join-Path $pdir '.inicio'), $since.ToString('o'), $utf8) }
  $out = Dispatch $Cards $mx
  if ($null -eq $out) { exit 5 }
  $bad = 0
  foreach ($n in $Cards) { $r = Test-Parecer $CARD[$n].parecer $since; Say ("{0} {1}: {2}" -f $n, $CARD[$n].parecer, $(if ($r.ok) { 'COMPLETO' } else { 'FALHOU - ' + $r.why })); if (-not $r.ok) { $bad++ } }
  if ($bad) { Say "$bad parecer(es) pendente(s). Use 'maestri check' no card e rode -Fase status; nao reenvie sem olhar."; exit 6 }
  Say 'Todos os pareceres gravados. Proximo passo: -Fase auditar'; exit 0
}

if ($Fase -eq 'auditar') {
  $ini = Get-Inicio
  foreach ($n in '02', '03', '04', '05') { $r = Test-Parecer $CARD[$n].parecer $ini; if (-not $r.ok) { Say "Parecer $n invalido ($($r.why)). Rode -Fase despachar antes."; exit 6 } }
  if (-not (Check-Cards @('06') $mx)) { exit 11 }
  $since = Get-Date
  $p6 = Join-Path $pdir $CARD['06'].parecer; if (Test-Path $p6) { Move-Item $p6 (Join-Path (Join-Path $pdir 'arquivo') ($since.ToString('yyyyMMdd-HHmmss') + '_' + $CARD['06'].parecer)) -Force }
  $out = Dispatch @('06') $mx
  if ($null -eq $out) { exit 5 }
  $r6 = Test-Parecer $CARD['06'].parecer $since
  Say ("06 {0}: {1}" -f $CARD['06'].parecer, $(if ($r6.ok) { 'COMPLETO' } else { 'FALHOU - ' + $r6.why }))
  if (-not $r6.ok) { exit 6 }
  $vetos = @([IO.File]::ReadAllLines($p6, $utf8) | Where-Object { $_ -match '\b(CALIBRA|QUARENTENA)\b' })
  Say ("Advogado do Diabo (06): {0} linha(s) CALIBRA/QUARENTENA no contraponto (consenso humanizado). O CEO responde por escrito onde divergir." -f $vetos.Count)
  $vetos | Select-Object -First 15 | ForEach-Object { Write-Host ('   ' + $_.Trim()) }
  Say 'Rodando o validador matematico...'
  & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $root 'validar_dados.ps1') -SemRelatorio
  $vrc = $LASTEXITCODE
  if ($vrc -ne 0) { Say 'VALIDADOR REPROVOU. Corrija a fonte (premissas/motor) e repita -Fase auditar.'; exit 7 }
  Say 'Auditoria concluida: validador ZERO divergencias. Consolide o carteira_dados.json/relatorio e rode -Fase publicar.'; exit 0
}

if ($Fase -eq 'publicar') {
  foreach ($n in '02', '03', '04', '05', '06') { $r = Test-Parecer $CARD[$n].parecer $null; if (-not $r.ok) { Say "Parecer $n invalido ($($r.why)). Nao publico."; exit 6 } }
  & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $root 'validar_dados.ps1')
  if ($LASTEXITCODE -ne 0) { Say 'Validador completo (com relatorio) reprovou. Nao publico.'; exit 7 }
  $git = Get-Git; if (-not $git) { Say 'git nao encontrado'; exit 8 }
  Set-Location $root
  & $git pull --rebase --autostash
  & $git add premissas.json carteira_dados.json relatorio_aporte_mensal.md pareceres CLAUDE.md 01_POLICY.md 02_PHILOSOPHY.md 03_DIAGRAMA_CERRADO.md app.js sw.js styles.css index.html valuation.ps1 validar_dados.ps1 aplicar_pareceres.ps1 orquestrador_maestri.ps1 varredura_noturna.ps1 motor_aporte.js simular_dia25.ps1 radar_renda_fixa_10h15.ps1 instalar_agendamento.ps1 prompts
  & $git diff --cached --quiet
  if ($LASTEXITCODE -eq 0) { Say 'Nada novo para commitar.' } else {
    & $git commit -m ("CEO multi-cards: " + $Modo + " " + (Get-Date).ToString('dd/MM/yyyy') + " (pareceres 02-06 + validador zero)")
    & $git push origin main
    if ($LASTEXITCODE -ne 0) { Say 'PUSH FALHOU (credenciais do GitHub?). Commit local feito.'; exit 9 }
  }
  $rf = Join-Path $root 'saida\resumo_ntfy.txt'
  if (Test-Path $rf) {
    $body = [IO.File]::ReadAllBytes($rf)
    try { Invoke-RestMethod -Uri 'https://ntfy.sh/holding-paulo-passos-9842' -Method Post -Body $body -ContentType 'text/plain; charset=utf-8' -Headers @{ Title = 'Holding PP - CEO multi-cards' } | Out-Null; Say 'ntfy enviado' } catch { Say ('ntfy falhou: ' + $_.Exception.Message) }
  }
  exit 0
}
