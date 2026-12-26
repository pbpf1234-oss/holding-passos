# varredura_noturna.ps1 - Robo CIO da Holding Paulo Passos (roda 18:30, seg-sex, via Agendador de Tarefas)
#   Dia comum      -> cobertura diaria (noticias, fatos relevantes, proventos; sem refazer DCF)
#   Dia 25         -> Comite Mensal completo (DCF, Bazin, Graham, Cerrado, bandas, RF) + relatorio_aporte_mensal.md
#                     (se o dia 25 cair no sabado/domingo, roda na sexta anterior)
# Uso manual: powershell -ExecutionPolicy Bypass -File varredura_noturna.ps1 [-Modo auto|diario|mensal] [-SemPush]
param([ValidateSet('auto', 'diario', 'mensal')][string]$Modo = 'auto', [switch]$SemPush)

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
$log = Join-Path $root ('logs\robo_' + $hoje.ToString('yyyy-MM-dd') + '.log')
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

# ---------- sincronizar repo ----------
# blindagem: o robo SEMPRE parte do estado exato do GitHub (descarta sobras locais de rodadas anteriores/interrompidas)
git fetch origin 2>&1 | ForEach-Object { Log ('git: ' + $_) }
if ($LASTEXITCODE -ne 0) { Log 'git fetch falhou - nao vou resetar'; Send-Ntfy 'Holding PP - robo falhou' 'git fetch origin falhou (rede ou credenciais). Nada foi alterado.' 4 @('warning'); exit 1 }
# seguranca: o reset --hard apagaria commits locais ainda nao enviados. Se houver, tenta enviar; se nao conseguir, NAO reseta.
$aheadTxt = (git rev-list --count origin/main..HEAD 2>$null | Select-Object -First 1)
if ($LASTEXITCODE -ne 0 -or -not ([string]$aheadTxt -match '^\d+$')) { Log 'git rev-list falhou - nao vou resetar'; Send-Ntfy 'Holding PP - robo falhou' 'Nao consegui contar os commits locais (git rev-list). Nada foi alterado.' 4 @('warning'); exit 1 }
$ahead = [int]$aheadTxt
if ($ahead -gt 0) {
  Log "$ahead commit(s) locais ainda nao enviados - tentando git push antes do reset"
  git branch -f backup-pre-reset HEAD 2>&1 | Out-Null
  git push origin HEAD:main 2>&1 | ForEach-Object { Log ('git: ' + $_) }
  if ($LASTEXITCODE -ne 0) { Log 'push falhou - nao vou resetar (evita perder trabalho local)'; Send-Ntfy 'Holding PP - robo parou' "Ha $ahead commit(s) locais nao enviados ao GitHub e o push falhou (credenciais?). Rode git push no PC; o robo nao resetou nada." 4 @('warning'); exit 1 }
}
git reset --hard origin/main 2>&1 | ForEach-Object { Log ('git: ' + $_) }
if ($LASTEXITCODE -ne 0) { Log 'git reset --hard falhou'; Send-Ntfy 'Holding PP - robo falhou' 'git fetch/reset --hard origin/main falhou (rede ou credenciais).' 4 @('warning'); exit 1 }
# arquivos nao rastreados que ja existiam ANTES da rodada (rascunhos do dono ou de outra sessao): nunca sao apagados nem commitados pelo robo
$pastasRodada = @('conhecimento', 'pareceres') | Where-Object { Test-Path (Join-Path $root $_) }
$preNaoRastreados = @()
if ($pastasRodada) {
  $preNaoRastreados = @(git ls-files --others --exclude-standard -- @pastasRodada 2>$null)
  if ($LASTEXITCODE -ne 0) { Log 'git ls-files falhou'; Send-Ntfy 'Holding PP - robo falhou' 'Nao consegui listar os arquivos locais (git ls-files). Nada foi alterado.' 4 @('warning'); exit 1 }
}
function Novos-Da-Rodada {
  if (-not $pastasRodada) { return @() }
  $agora = @(git ls-files --others --exclude-standard -- @pastasRodada 2>$null)
  if ($LASTEXITCODE -ne 0) { throw 'git ls-files falhou' }
  return @($agora | Where-Object { $preNaoRastreados -notcontains $_ })
}
# descarta SO o que a rodada gerou: rastreados voltam ao HEAD (origin/main do inicio); nao rastreados novos sao apagados; os de antes ficam
function Descartar-Rodada {
  try {
    $rastreados = @('carteira_dados.json', 'premissas.json', 'relatorio_aporte_mensal.md', 'conhecimento', 'pareceres') | Where-Object { (git ls-files -- $_ 2>$null) }
    if ($rastreados) { git checkout HEAD -- @rastreados 2>&1 | ForEach-Object { Log ('git: ' + $_) }; if ($LASTEXITCODE -ne 0) { throw 'git checkout falhou' } }
    foreach ($f in (Novos-Da-Rodada)) { Remove-Item -LiteralPath (Join-Path $root $f) -Force -ErrorAction Stop }
    Log 'Rodada descartada (so o que ela gerou).'
  } catch {
    Log ('DESCARTE FALHOU: ' + $_)
    Send-Ntfy 'Holding PP - descarte falhou' 'A rodada foi reprovada e o descarte automatico falhou. Nada foi publicado, mas o PC ficou com alteracoes locais: confira antes da proxima rodada.' 4 @('warning')
    exit 6
  }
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
  # rastreados alterados + nao rastreados NOVOS desta rodada (rascunhos que ja existiam antes ficam fora do commit)
  $okAdd = $true
  git add -u -- @alvos 2>&1 | ForEach-Object { Log ('git: ' + $_) }; if ($LASTEXITCODE -ne 0) { $okAdd = $false }
  try { $novos = @(Novos-Da-Rodada | Where-Object { $_ -like 'conhecimento/*' -or $_ -like 'pareceres/especialistas/*' }) } catch { $novos = @(); $okAdd = $false }
  if ($okAdd -and $novos) { git add -- @novos 2>&1 | ForEach-Object { Log ('git: ' + $_) }; if ($LASTEXITCODE -ne 0) { $okAdd = $false } }
  if (-not $okAdd) { Log 'git add falhou'; Send-Ntfy 'Holding PP - robo nao publicou' 'git add falhou; nada foi publicado. Veja o log.' 4 @('warning'); exit 5 }
  git diff --cached --quiet
  $dq = $LASTEXITCODE
  if ($dq -gt 1) { Log 'git diff --cached falhou'; Send-Ntfy 'Holding PP - robo nao publicou' 'git diff falhou; nada foi publicado. Veja o log.' 4 @('warning'); exit 5 }
  if ($dq -eq 1) {
    git commit -m ("Robo CIO: $tipo " + $hoje.ToString('dd/MM/yyyy')) 2>&1 | ForEach-Object { Log ('git: ' + $_) }
    if ($LASTEXITCODE -ne 0) { Log 'git commit falhou'; Send-Ntfy 'Holding PP - robo nao publicou' 'git commit falhou; nada foi publicado. Veja o log.' 4 @('warning'); exit 5 }
    git push 2>&1 | ForEach-Object { Log ('git: ' + $_) }
    if ($LASTEXITCODE -ne 0) { git pull --rebase --autostash 2>&1 | Out-Null; git push 2>&1 | ForEach-Object { Log ('git: ' + $_) } }
    if ($LASTEXITCODE -ne 0) { Log 'git push falhou'; Send-Ntfy 'Holding PP - robo nao publicou' 'A analise foi feita, mas o git push falhou (rede ou credenciais): o app nao recebeu. O commit ficou no PC; a proxima rodada tenta enviar.' 4 @('warning'); exit 5 }
  } else { Log 'Sem mudancas para commitar.' }
}

# ---------- notificacao ----------
$resumo = if (Test-Path $resumoPath) { [IO.File]::ReadAllText($resumoPath, [Text.Encoding]::UTF8).Trim() } else { 'Robo concluido, mas sem resumo gerado. Abra o app.' }
if ($resumo.Length -gt 3500) { $resumo = $resumo.Substring(0, 3500) + '...' }
$resumo += "`n`nApp: $APP"
$titulo = if ($Modo -eq 'mensal') { 'Holding PP - Comite Mensal ' + $hoje.ToString('dd/MM') } else { 'Holding PP - Cobertura 18h30 ' + $hoje.ToString('dd/MM') }
Send-Ntfy $titulo $resumo 3 $(if ($Modo -eq 'mensal') { @('moneybag', 'bar_chart') } else { @('bar_chart') })
Log 'Fim'
