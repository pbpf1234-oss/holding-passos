# instalar_no_pc_novo.ps1 - roda no COMPUTADOR NOVO (PowerShell). ASCII only.
# Pre-requisito: ter copiado e DESCOMPACTADO Migracao_Holding.zip na Area de Trabalho (pasta Migracao_Holding).
# Uso: powershell -ExecutionPolicy Bypass -File instalar_no_pc_novo.ps1
$ErrorActionPreference = 'Continue'
$u = $env:USERPROFILE
$pack = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Migracao_Holding'
$repo = Join-Path $u 'Documents\HOLDING PESSOAL - PAULO PASSOS'
function Passo($t) { Write-Host "`n== $t" -ForegroundColor Cyan }

Passo '1) Programas (winget)'
foreach ($p in @(@('Git.Git','git'), @('OpenJS.NodeJS.LTS','node'))) {
  if (-not (Get-Command $p[1] -ErrorAction SilentlyContinue)) { winget install -e --id $p[0] --accept-package-agreements --accept-source-agreements } else { Write-Host "$($p[1]) ja instalado" }
}
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
if (-not (Get-Command claude -ErrorAction SilentlyContinue)) { Write-Host 'Instale o Claude Code: https://claude.com/claude-code (instalador oficial) e rode este script de novo.' -ForegroundColor Yellow }
if (-not (Get-Command codex -ErrorAction SilentlyContinue)) { npm install -g @openai/codex }
if (-not (Get-Command gemini -ErrorAction SilentlyContinue)) { npm install -g @google/gemini-cli }
Write-Host 'Maestri: instale o app Maestri (mesma conta/licenca) antes do passo 4.'

Passo '2) Repositorio do GitHub (mesmo caminho do PC antigo)'
if (-not (Test-Path (Join-Path $repo '.git'))) { git clone https://github.com/pbpf1234-oss/holding-passos.git $repo } else { git -C $repo pull --rebase }
git -C $repo config user.name 'Holding Paulo Passos - Comite Mensal'

Passo '3) Arquivos que o git ignora'
$ign = Join-Path $pack 'projeto_ignorado'
if (Test-Path $ign) { Copy-Item "$ign\*" $repo -Recurse -Force; Write-Host 'copiado' }

Passo '4) Estado do Maestri (FECHE o Maestri antes)'
if (Get-Process -Name maestri*,Maestri* -ErrorAction SilentlyContinue) { Write-Host 'Feche o Maestri e rode de novo este passo.' -ForegroundColor Yellow }
else { New-Item -ItemType Directory -Force "$u\.maestri" | Out-Null; Copy-Item "$pack\maestri_home\*" "$u\.maestri" -Recurse -Force; Write-Host 'copiado' }

Passo '5) Claude Code (memoria e configuracao)'
New-Item -ItemType Directory -Force "$u\.claude" | Out-Null
if (Test-Path "$pack\claude\projects") { Copy-Item "$pack\claude\projects" "$u\.claude" -Recurse -Force }
if (Test-Path "$pack\claude\skills") { Copy-Item "$pack\claude\skills" "$u\.claude" -Recurse -Force }
if ((Test-Path "$pack\claude\settings.json") -and -not (Test-Path "$u\.claude\settings.json")) { Copy-Item "$pack\claude\settings.json" "$u\.claude" }
New-Item -ItemType Directory -Force "$u\.codex","$u\.gemini" | Out-Null
if ((Test-Path "$pack\codex\config.toml") -and -not (Test-Path "$u\.codex\config.toml")) { Copy-Item "$pack\codex\config.toml" "$u\.codex" }
if ((Test-Path "$pack\gemini\settings.json") -and -not (Test-Path "$u\.gemini\settings.json")) { Copy-Item "$pack\gemini\settings.json" "$u\.gemini" }

Passo '6) Agendamentos (Windows)'
powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $repo 'instalar_agendamento.ps1')
$ac = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument ('-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + (Join-Path $repo 'radar_renda_fixa_10h15.ps1') + '"') -WorkingDirectory $repo
$tg = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Monday,Tuesday,Wednesday,Thursday,Friday -At '10:15'
Register-ScheduledTask -TaskName 'HoldingPP_Radar_RF_10h15' -Action $ac -Trigger $tg -Settings (New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries) -Force | Out-Null
Get-ScheduledTask -TaskName 'HoldingPP*' | Select-Object TaskName, State

Passo '7) Verificacao'
Push-Location $repo
node --check app.js; node --check proventos.js
powershell -NoProfile -ExecutionPolicy Bypass -File validar_dados.ps1 | Select-Object -Last 3
git status --short | Select-Object -First 5
Pop-Location

Write-Host "`nFALTA FAZER A MAO (logins): claude (abrir e entrar), codex login, gemini (entrar com Google), Maestri (entrar na licenca)." -ForegroundColor Yellow
