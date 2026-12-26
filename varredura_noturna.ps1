# varredura_noturna.ps1 - Robo CIO da Holding Paulo Passos (roda 18:30, seg-sex, via Agendador de Tarefas)
#   Dia comum      -> cobertura diaria (noticias, fatos relevantes, proventos; sem refazer DCF)
#   Dia 25         -> Comite Mensal completo (DCF, Bazin, Graham, Cerrado, bandas, RF) + relatorio_aporte_mensal.md
#                     (se o dia 25 cair no sabado/domingo, roda na sexta anterior)
# Uso manual: powershell -ExecutionPolicy Bypass -File varredura_noturna.ps1 [-Modo auto|diario|mensal] [-SemPush]
# Duas etapas (revisao do Lince, 26/12/2026): o LANCADOR (esta copia, na pasta do dono) nunca mexe nos arquivos do dono; ele so
# faz git fetch, prepara uma WORKTREE EXCLUSIVA do robo ($env:LOCALAPPDATA\HoldingPP\robo) no estado exato do GitHub e chama a
# copia do script que esta nela (-NaWorktree). A rodada inteira (Claude, validador, descarte, commit, push) acontece so na worktree.
param([ValidateSet('auto', 'diario', 'mensal')][string]$Modo = 'auto', [switch]$SemPush, [switch]$NaWorktree, [string]$LogFile = '')

$ErrorActionPreference = 'Continue'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root
$TOPIC = 'https://ntfy.sh/'
$TOPIC_NAME = 'holding-paulo-passos-9842'
$APP = 'https://pbpf1234-oss.github.io/holding-passos/'
$utf8 = New-Object Text.UTF8Encoding $false
[Console]::OutputEncoding = $utf8; $OutputEncoding = $utf8

New-Item -ItemType Directory -Force (Join-Path $root 'logs') | Out-Null
New-Item -ItemType Directory -Force (Join-Path $root 'saida') | Out-Null
$hoje = Get-Date
$log = if ($LogFile) { $LogFile } else { Join-Path $root ('logs\robo_' + $hoje.ToString('yyyy-MM-dd') + '.log') }
function Log($m) { $l = (Get-Date).ToString('HH:mm:ss') + ' ' + $m; Add-Content -Path $log -Value $l -Encoding UTF8; Write-Host $l }

function Send-Ntfy([string]$title, [string]$msg, [int]$prio = 3, [string[]]$tags = @('bar_chart')) {
  $body = [ordered]@{ topic = $TOPIC_NAME; title = $title; message = $msg; priority = $prio; tags = $tags; click = $APP } | ConvertTo-Json -Depth 3
  try {
    Invoke-RestMethod -Uri $TOPIC -Method Post -ContentType 'application/json; charset=utf-8' -Body $utf8.GetBytes($body) | Out-Null
    Log 'ntfy enviado'
  } catch { Log ('ntfy falhou: ' + $_.Exception.Message) }
}

function Test-DiaComite([datetime]$d) {
  $fds = @('Saturday', 'Sunday')
  if ($d.Day -eq 25 -and $fds -notcontains $d.DayOfWeek.ToString()) { return $true }
  if ($d.DayOfWeek -eq 'Friday' -and ($d.AddDays(1).Day -eq 25 -or $d.AddDays(2).Day -eq 25)) { return $true }
  return $false
}

# ---------- decidir o modo ----------
if ($Modo -eq 'auto') {
  if (@('Saturday', 'Sunday') -contains $hoje.DayOfWeek.ToString()) { Log 'Fim de semana - nada a fazer.'; exit 0 }
  $Modo = if (Test-DiaComite $hoje) { 'mensal' } else { 'diario' }
}
Log "Inicio - modo $Modo"

# ---------- carregar o PATH explicitamente (o Agendador de Tarefas roda com PATH reduzido) ----------
$extra = @(
  (Join-Path $env:USERPROFILE '.local\bin'),
  (Join-Path $env:LOCALAPPDATA 'Programs\MinGit\cmd'),
  (Join-Path $env:ProgramFiles 'Git\cmd'),
  (Join-Path $env:ProgramFiles 'nodejs'),
  (Join-Path $env:APPDATA 'npm'),
  (Join-Path $env:LOCALAPPDATA 'Programs\Python\Python312'),
  (Join-Path $env:SystemRoot 'System32\WindowsPowerShell\v1.0')
) | Where-Object { $_ -and (Test-Path $_) }
$envPath = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
$env:Path = (($extra + ($envPath -split ';') + ($env:Path -split ';')) | Where-Object { $_ } | Select-Object -Unique) -join ';'
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { Log 'git nao encontrado no PATH'; Send-Ntfy 'Holding PP - robo falhou' 'git nao encontrado no PATH do robo.' 4 @('warning'); exit 1 }

# ---------- localizar o claude ----------
$claude = Join-Path $env:USERPROFILE '.local\bin\claude.exe'
if (-not (Test-Path $claude)) { $c = Get-Command claude -ErrorAction SilentlyContinue; if ($c) { $claude = $c.Source } else { Log 'claude nao encontrado'; Send-Ntfy 'Holding PP - robo falhou' 'Claude Code nao encontrado no PATH.' 4 @('warning'); exit 1 } }

# ---------- etapa 1 (LANCADOR): worktree exclusiva do robo ----------
if (-not $NaWorktree) {
  $wt = Join-Path $env:LOCALAPPDATA 'HoldingPP\robo'
  function Falha-Lancador([string]$m) { Log $m; Send-Ntfy 'Holding PP - robo falhou' ($m + ' Nada foi alterado na pasta do dono.') 4 @('warning'); exit 1 }
  git -C $root fetch origin 2>&1 | ForEach-Object { Log ('git: ' + $_) }
  if ($LASTEXITCODE -ne 0) { Falha-Lancador 'git fetch origin falhou (rede ou credenciais).' }
  if (-not (Test-Path (Join-Path $wt '.git'))) {
    git -C $root worktree prune 2>&1 | Out-Null
    New-Item -ItemType Directory -Force (Split-Path $wt -Parent) | Out-Null
    git -C $root worktree add --detach $wt origin/main 2>&1 | ForEach-Object { Log ('git: ' + $_) }
    if ($LASTEXITCODE -ne 0) { Falha-Lancador 'Nao consegui criar a worktree do robo.' }
  }
  # commit de rodada anterior que nao subiu: tenta enviar (rebase sobre o GitHub) antes de zerar a worktree
  $aheadTxt = @(git -C $wt rev-list --count origin/main..HEAD 2>$null)[0]
  if ($LASTEXITCODE -ne 0 -or -not ([string]$aheadTxt -match '^\d+$')) { Falha-Lancador 'git rev-list falhou na worktree do robo.' }
  if ([int]$aheadTxt -gt 0) {
    Log "$aheadTxt commit(s) do robo ainda nao enviados - tentando enviar"
    git -C $wt branch -f backup-robo HEAD 2>&1 | Out-Null
    git -C $wt rebase origin/main 2>&1 | ForEach-Object { Log ('git: ' + $_) }
    if ($LASTEXITCODE -ne 0) { git -C $wt rebase --abort 2>&1 | Out-Null; Falha-Lancador "Ha $aheadTxt commit(s) do robo que nao encaixam no GitHub (conflito); copia no ramo backup-robo." }
    git -C $wt push origin HEAD:main 2>&1 | ForEach-Object { Log ('git: ' + $_) }
    if ($LASTEXITCODE -ne 0) { Falha-Lancador "Ha $aheadTxt commit(s) do robo nao enviados e o push falhou (credenciais?)." }
    git -C $root fetch origin 2>&1 | Out-Null
  }
  git -C $wt reset --hard origin/main 2>&1 | ForEach-Object { Log ('git: ' + $_) }
  if ($LASTEXITCODE -ne 0) { Falha-Lancador 'git reset --hard na worktree do robo falhou.' }
  git -C $wt clean -fdq 2>&1 | ForEach-Object { Log ('git: ' + $_) }
  if ($LASTEXITCODE -ne 0) { Falha-Lancador 'git clean na worktree do robo falhou.' }
  $filho = Join-Path $wt 'varredura_noturna.ps1'
  $args2 = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', $filho, '-Modo', $Modo, '-NaWorktree', '-LogFile', $log)
  if ($SemPush) { $args2 += '-SemPush' }
  Log "Rodada na worktree exclusiva: $wt"
  & powershell @args2
  exit $LASTEXITCODE
}

# ---------- etapa 2 (RODADA): so dentro da worktree exclusiva ----------
$gd = @(git rev-parse --git-dir 2>$null)[0]
if ($LASTEXITCODE -ne 0 -or ([string]$gd -notmatch 'worktrees')) { Log 'Rodada fora da worktree exclusiva - abortando'; Send-Ntfy 'Holding PP - robo falhou' 'A rodada so roda na worktree exclusiva do robo. Nada foi alterado.' 4 @('warning'); exit 1 }
# worktree exclusiva: ninguem mais escreve aqui, entao descartar = voltar tudo ao commit do inicio
function Descartar-Rodada {
  git reset --hard HEAD 2>&1 | ForEach-Object { Log ('git: ' + $_) }; $a = $LASTEXITCODE
  git clean -fdq 2>&1 | ForEach-Object { Log ('git: ' + $_) }; $b = $LASTEXITCODE
  if ($a -ne 0 -or $b -ne 0) { Log 'DESCARTE FALHOU'; Send-Ntfy 'Holding PP - descarte falhou' 'A rodada foi reprovada e o descarte na worktree do robo falhou. Nada foi publicado; a proxima rodada recria a worktree a partir do GitHub.' 4 @('warning'); exit 6 }
  Log 'Rodada descartada.'
}

# ---------- montar prompt ----------
$dias = @{ Monday = 'segunda-feira'; Tuesday = 'terca-feira'; Wednesday = 'quarta-feira'; Thursday = 'quinta-feira'; Friday = 'sexta-feira'; Saturday = 'sabado'; Sunday = 'domingo' }
$arq = if ($Modo -eq 'mensal') { 'prompts\comite_mensal.md' } else { 'prompts\varredura_diaria.md' }
$prompt = [IO.File]::ReadAllText((Join-Path $root $arq), [Text.Encoding]::UTF8)
$prompt = $prompt.Replace('{{DATA}}', $hoje.ToString('dd/MM/yyyy')).Replace('{{DATA_ISO}}', $hoje.ToString('yyyy-MM-dd')).Replace('{{DIA_SEMANA}}', $dias[$hoje.DayOfWeek.ToString()]).Replace('{{PASTA}}', $root)
$resumoPath = Join-Path $root 'saida\resumo_ntfy.txt'
if (Test-Path $resumoPath) { Remove-Item $resumoPath -Force }

# ---------- rodar o Claude Code (headless) ----------
$ini = Get-Date
$out = $prompt | & $claude -p --dangerously-skip-permissions --output-format text 2>&1
$rc = $LASTEXITCODE
Add-Content -Path $log -Value ($out | Out-String) -Encoding UTF8
Log ("claude terminou rc=$rc em " + [int]((Get-Date) - $ini).TotalMinutes + ' min')

if ($rc -ne 0) {
  Descartar-Rodada
  Send-Ntfy 'Holding PP - robo 18h30 falhou' ("O Claude Code saiu com codigo $rc. Veja logs\robo_" + $hoje.ToString('yyyy-MM-dd') + '.log no PC.') 4 @('warning')
  exit $rc
}

# ---------- validar JSON gerado ----------
try { [IO.File]::ReadAllText((Join-Path $root 'carteira_dados.json'), [Text.Encoding]::UTF8) | ConvertFrom-Json | Out-Null }
catch {
  Log 'carteira_dados.json invalido - revertendo'; Descartar-Rodada
  Send-Ntfy 'Holding PP - dados invalidos' 'O robo gerou um carteira_dados.json invalido; alteracoes descartadas. Veja o log.' 4 @('warning'); exit 2
}

# ---------- trava multi-agentes: sem Parecer do Advogado do Diabo, descarta tudo ----------
$advOk = $false
try {
  if ($Modo -eq 'mensal') {
    $relPath = Join-Path $root 'relatorio_aporte_mensal.md'
    $rel = [IO.File]::ReadAllText($relPath, [Text.Encoding]::UTF8)
    $advOk = ((Get-Item $relPath).LastWriteTime -ge $ini) -and ($rel -match 'Parecer do Advogado do Diabo')
  } else {
    $cj = [IO.File]::ReadAllText((Join-Path $root 'carteira_dados.json'), [Text.Encoding]::UTF8) | ConvertFrom-Json
    $advOk = ($cj.boletim -and $cj.boletim.data -eq $hoje.ToString('yyyy-MM-dd') -and -not [string]::IsNullOrWhiteSpace([string]$cj.boletim.advogado))
  }
} catch { $advOk = $false }
if (-not $advOk) {
  Log 'Protocolo multi-agentes NAO cumprido (sem Parecer do Advogado do Diabo) - descartando alteracoes'
  Descartar-Rodada
  Send-Ntfy 'Holding PP - protocolo multi-agentes violado' 'O robo terminou sem o Parecer do Advogado do Diabo (Arquitetura Multi-Agentes obrigatoria). Alteracoes descartadas; nada foi publicado. Veja o log.' 4 @('warning'); exit 3
}

# ---------- trava do validador: qualquer divergencia numerica descarta tudo ----------
$valArgs = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', (Join-Path $root 'validar_dados.ps1'))
if ($Modo -ne 'mensal') { $valArgs += '-SemRelatorio' }
$valOut = & powershell @valArgs 2>&1 | Out-String
$valRc = $LASTEXITCODE
Add-Content -Path $log -Value $valOut -Encoding UTF8
if ($valRc -ne 0) {
  Log 'validar_dados.ps1 encontrou divergencias - descartando alteracoes'
  Descartar-Rodada
  Send-Ntfy 'Holding PP - validador reprovou os dados' 'validar_dados.ps1 encontrou divergencias numericas. Alteracoes descartadas; nada foi publicado. Veja o log.' 4 @('warning'); exit 4
}
Log 'validar_dados.ps1: ZERO DIVERGENCIAS'

# ---------- commit + push ----------
$tipo = if ($Modo -eq 'mensal') { 'Comite Mensal' } else { 'Cobertura diaria' }
if (-not $SemPush) {
  $alvos = @('carteira_dados.json', 'premissas.json', 'relatorio_aporte_mensal.md', 'conhecimento', 'pareceres/especialistas') | Where-Object { Test-Path (Join-Path $root $_) }
  function Falha-Publicar([string]$m) { Log $m; Send-Ntfy 'Holding PP - robo nao publicou' ($m + ' Nada foi publicado. Veja o log.') 4 @('warning'); exit 5 }
  git add -A -- @alvos 2>&1 | ForEach-Object { Log ('git: ' + $_) }
  if ($LASTEXITCODE -ne 0) { Falha-Publicar 'git add falhou.' }
  # confere a lista antes de publicar: so os alvos da rodada podem estar no commit
  $staged = @(git diff --cached --name-only 2>$null)
  if ($LASTEXITCODE -ne 0) { Falha-Publicar 'git diff --cached falhou.' }
  $fora = @($staged | Where-Object { $f = $_; -not ($alvos | Where-Object { $f -eq $_ -or $f.StartsWith($_ + '/') }) })
  if ($fora) { Descartar-Rodada; Falha-Publicar ('Arquivo fora dos alvos no commit: ' + ($fora -join ', ') + '.') }
  if ($staged.Count -gt 0) {
    git commit -m ("Robo CIO: $tipo " + $hoje.ToString('dd/MM/yyyy')) 2>&1 | ForEach-Object { Log ('git: ' + $_) }
    if ($LASTEXITCODE -ne 0) { Falha-Publicar 'git commit falhou.' }
    git push origin HEAD:main 2>&1 | ForEach-Object { Log ('git: ' + $_) }
    if ($LASTEXITCODE -ne 0) {
      git fetch origin 2>&1 | Out-Null
      git rebase origin/main 2>&1 | ForEach-Object { Log ('git: ' + $_) }
      if ($LASTEXITCODE -ne 0) { git rebase --abort 2>&1 | Out-Null; Falha-Publicar 'O GitHub mudou durante a rodada e o commit do robo nao encaixa (conflito); ficou na worktree do robo.' }
      git push origin HEAD:main 2>&1 | ForEach-Object { Log ('git: ' + $_) }
    }
    if ($LASTEXITCODE -ne 0) { Falha-Publicar 'A analise foi feita, mas o git push falhou (rede ou credenciais): o app nao recebeu. O commit ficou na worktree do robo; a proxima rodada tenta enviar.' }
  } else { Log 'Sem mudancas para commitar.' }
}

# ---------- notificacao ----------
$resumo = if (Test-Path $resumoPath) { [IO.File]::ReadAllText($resumoPath, [Text.Encoding]::UTF8).Trim() } else { 'Robo concluido, mas sem resumo gerado. Abra o app.' }
if ($resumo.Length -gt 3500) { $resumo = $resumo.Substring(0, 3500) + '...' }
$resumo += "`n`nApp: $APP"
$titulo = if ($Modo -eq 'mensal') { 'Holding PP - Comite Mensal ' + $hoje.ToString('dd/MM') } else { 'Holding PP - Cobertura 18h30 ' + $hoje.ToString('dd/MM') }
Send-Ntfy $titulo $resumo 3 $(if ($Modo -eq 'mensal') { @('moneybag', 'bar_chart') } else { @('bar_chart') })
Log 'Fim'
