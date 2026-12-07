# exportar_no_pc_antigo.ps1 - roda NESTE computador. Gera a pasta "Migracao_Holding" na Area de Trabalho
# com tudo que NAO esta no GitHub. NAO copia senhas/tokens (login e refeito no PC novo).
# Uso: powershell -ExecutionPolicy Bypass -File migracao\exportar_no_pc_antigo.ps1
$ErrorActionPreference = 'Stop'
$repo = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$out  = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Migracao_Holding'
if (Test-Path $out) { Remove-Item $out -Recurse -Force }
New-Item -ItemType Directory -Path $out | Out-Null
$u = $env:USERPROFILE

# 0) o repositorio precisa estar 100% no GitHub
Push-Location $repo
$pend = git status --porcelain
$ahead = git rev-list --count '@{u}..HEAD' 2>$null
Pop-Location
if ($pend -or ($ahead -gt 0)) { Write-Host 'ATENCAO: ha alteracoes nao enviadas ao GitHub. Faca commit + push antes de migrar.' -ForegroundColor Yellow; $pend | Select-Object -First 10 } else { Write-Host 'OK: repositorio sincronizado com o GitHub.' -ForegroundColor Green }

# 1) arquivos do projeto que o git ignora (papeis dos agentes, pareceres antigos, saidas)
$p = Join-Path $out 'projeto_ignorado'
foreach ($d in '.maestri','pareceres\arquivo','saida','logs') { if (Test-Path (Join-Path $repo $d)) { Copy-Item (Join-Path $repo $d) (Join-Path $p $d) -Recurse -Force } }

# 2) estado do Maestri (workspaces, partituras, contas, preferencias) - sem credenciais de licenca
$m = Join-Path $out 'maestri_home'
New-Item -ItemType Directory -Path $m | Out-Null
Get-ChildItem "$u\.maestri" -Force | Where-Object { $_.Name -notin '.license-credentials.json','license.json','updater.log','window-trace.log' } | ForEach-Object { Copy-Item $_.FullName $m -Recurse -Force }

# 3) Claude Code: memoria/historico DESTE projeto + configuracao (sem .credentials.json)
$c = Join-Path $out 'claude'
New-Item -ItemType Directory -Path $c | Out-Null
Get-ChildItem "$u\.claude\projects" -Directory | Where-Object Name -like 'C--Users-User-Documents-HOLDING-PESSOAL---PAULO-PASSOS*' | ForEach-Object { Copy-Item $_.FullName (Join-Path $c ('projects\' + $_.Name)) -Recurse -Force }
foreach ($f in 'settings.json') { if (Test-Path "$u\.claude\$f") { Copy-Item "$u\.claude\$f" $c } }
if (Test-Path "$u\.claude\skills") { Copy-Item "$u\.claude\skills" (Join-Path $c 'skills') -Recurse -Force; Remove-Item (Join-Path $c 'skills\.trash') -Recurse -Force -ErrorAction SilentlyContinue }

# 4) Codex e Gemini: so configuracao (sem auth.json / tokens)
$cx = Join-Path $out 'codex'; New-Item -ItemType Directory -Path $cx | Out-Null
if (Test-Path "$u\.codex\config.toml") { Copy-Item "$u\.codex\config.toml" $cx }
$gm = Join-Path $out 'gemini'; New-Item -ItemType Directory -Path $gm | Out-Null
if (Test-Path "$u\.gemini\settings.json") { Copy-Item "$u\.gemini\settings.json" $gm }

# 5) tarefas agendadas (XML)
$t = Join-Path $out 'tarefas'; New-Item -ItemType Directory -Path $t | Out-Null
Get-ScheduledTask | Where-Object { $_.TaskName -match 'Holding' } | ForEach-Object { Export-ScheduledTask -TaskName $_.TaskName | Out-File (Join-Path $t ($_.TaskName + '.xml')) -Encoding utf8 }

# 6) variaveis de ambiente do usuario (so nomes e valores nao secretos) + versoes
$info = @("Exportado em: $(Get-Date -Format s)", "Usuario: $env:USERNAME", "Repo: $repo", "Node: $(node -v)", "Git: $(git --version)", "Claude: $(claude --version 2>$null)")
$info | Out-File (Join-Path $out 'info_pc_antigo.txt') -Encoding utf8

$zip = "$out.zip"; if (Test-Path $zip) { Remove-Item $zip -Force }
Compress-Archive -Path "$out\*" -DestinationPath $zip
Write-Host ("Pronto: " + $zip + "  (" + [math]::Round((Get-Item $zip).Length/1MB,1) + " MB)") -ForegroundColor Green
Write-Host 'Copie o .zip (pendrive/Drive pessoal) para o PC novo. Ele NAO contem senhas.'
