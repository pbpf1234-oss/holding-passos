# varredura_noturna.ps1 - Robo CIO da Holding Paulo Passos (roda 18:30, seg-sex, via Agendador de Tarefas)
#   Dia comum      -> cobertura diaria (noticias, fatos relevantes, proventos; sem refazer DCF)
#   Dia 25         -> Comite Mensal completo (DCF, Bazin, Graham, Cerrado, bandas, RF) + relatorio_aporte_mensal.md
#                     (se o dia 25 cair no sabado/domingo, roda na sexta anterior)
# Uso manual: powershell -ExecutionPolicy Bypass -File varredura_noturna.ps1 [-Modo auto|diario|mensal] [-SemPush]
# Duas etapas (revisao do Lince, 26/12/2026): o LANCADOR (esta copia, na pasta do dono) nunca mexe nos arquivos do dono; ele so
# faz git fetch, prepara uma WORKTREE EXCLUSIVA do robo ($env:LOCALAPPDATA\HoldingPP\robo) no estado exato do GitHub e chama a
# copia do script que esta nela (-NaWorktree). A rodada inteira (Claude, validador, descarte, commit, push) acontece so na worktree.
param([ValidateSet('auto', 'diario', 'mensal')][string]$Modo = 'auto', [switch]$SemPush, [switch]$NaWorktree, [string]$LogFile = '', [string]$Token = '', [string]$Comum = '')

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

# ---------- utilitarios das duas etapas ----------
function Caminho([string]$p, [string]$base) { if (-not $p) { return '' }; if (-not [IO.Path]::IsPathRooted($p)) { $p = Join-Path $base $p }; return [IO.Path]::GetFullPath($p).TrimEnd('\', '/').ToLowerInvariant() }
# confere que $dir e a worktree exclusiva: raiz = $dir, mesmo repositorio do dono (git-common-dir) e HEAD destacado
function Teste-Worktree([string]$dir, [string]$comumEsperado) {
  $top = @(git -C $dir rev-parse --show-toplevel 2>$null)[0]; if ($LASTEXITCODE -ne 0) { return 'rev-parse --show-toplevel falhou' }
  $cd = @(git -C $dir rev-parse --git-common-dir 2>$null)[0]; if ($LASTEXITCODE -ne 0) { return 'rev-parse --git-common-dir falhou' }
  $gd = @(git -C $dir rev-parse --git-dir 2>$null)[0]; if ($LASTEXITCODE -ne 0) { return 'rev-parse --git-dir falhou' }
  git -C $dir symbolic-ref -q HEAD 2>$null | Out-Null; $presa = ($LASTEXITCODE -eq 0)
  if ((Caminho $top $dir) -ne (Caminho $dir '')) { return "raiz inesperada ($top)" }
  if ($comumEsperado -and (Caminho $cd $dir) -ne $comumEsperado) { return "repositorio inesperado ($cd)" }
  if ((Caminho $gd $dir) -notmatch '[\\/]worktrees[\\/]') { return 'nao e uma worktree' }
  if ($presa) { return 'HEAD nao esta destacado' }
  return $null
}
# encaixa o commit local sobre o GitHub e REVALIDA antes de enviar: recusa se o GitHub mudou arquivos da rodada no meio,
# se o rebase der conflito ou se o validador nao der ZERO no resultado combinado
function Encaixar-E-Validar([string]$dir, [bool]$comRelatorio) {
  git -C $dir fetch origin 2>&1 | ForEach-Object { Log ('git: ' + $_) }; if ($LASTEXITCODE -ne 0) { return 'git fetch falhou' }
  $rem = @(git -C $dir rev-parse origin/main 2>$null)[0]; if ($LASTEXITCODE -ne 0 -or -not ([string]$rem -match '^[0-9a-f]{40}$')) { return 'rev-parse origin/main falhou' }   # revisao conferida fica fixa (fetch concorrente nao troca)
  $mb = @(git -C $dir merge-base HEAD $rem 2>$null)[0]; if ($LASTEXITCODE -ne 0 -or -not $mb) { return 'merge-base falhou' }
  $mud = @(git -C $dir diff --name-only $mb $rem 2>$null); if ($LASTEXITCODE -ne 0) { return 'git diff falhou' }
  $crit = @($mud | Where-Object { @('premissas.json', 'carteira_dados.json', 'relatorio_aporte_mensal.md', 'valuation.ps1') -contains $_ -or $_ -like 'conhecimento/*' -or $_ -like 'pareceres/especialistas/*' })
  if ($crit) { return ('o GitHub mudou arquivos da rodada durante a execucao: ' + ($crit -join ', ')) }
  git -C $dir rebase $rem 2>&1 | ForEach-Object { Log ('git: ' + $_) }
  if ($LASTEXITCODE -ne 0) { git -C $dir rebase --abort 2>&1 | Out-Null; return 'conflito no rebase' }
  $va = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', (Join-Path $dir 'validar_dados.ps1')); if (-not $comRelatorio) { $va += '-SemRelatorio' }
  $vo = & powershell @va 2>&1 | Out-String; $vr = $LASTEXITCODE; Add-Content -Path $log -Value $vo -Encoding UTF8
  if ($vr -ne 0) { return 'o validador reprovou o resultado depois do encaixe' }
  return $null
}

# ---------- etapa 1 (LANCADOR): worktree exclusiva do robo ----------
if (-not $NaWorktree) {
  $wt = Join-Path $env:LOCALAPPDATA 'HoldingPP\robo'
  function Falha-Lancador([string]$m) { Log $m; Send-Ntfy 'Holding PP - robo falhou' ($m + ' Nada foi alterado na pasta do dono.') 4 @('warning'); exit 1 }
  # uma rodada por vez: a trava fica com o lancador ate o filho terminar (processo encerrado = trava liberada)
  $trava = New-Object System.Threading.Mutex($false, 'Global\HoldingPP-Robo')
  $temTrava = $false; try { $temTrava = $trava.WaitOne(0) } catch [System.Threading.AbandonedMutexException] { $temTrava = $true }
  if (-not $temTrava) { Log 'Outra rodada do robo em andamento - saindo sem mexer em nada'; Send-Ntfy 'Holding PP - robo ja rodando' 'Ja existe uma rodada do robo em andamento; esta chamada saiu sem alterar nada.' 3 @('hourglass'); exit 7 }
  git -C $root fetch origin 2>&1 | ForEach-Object { Log ('git: ' + $_) }
  if ($LASTEXITCODE -ne 0) { Falha-Lancador 'git fetch origin falhou (rede ou credenciais).' }
  $cdRoot = @(git -C $root rev-parse --git-common-dir 2>$null)[0]; if ($LASTEXITCODE -ne 0 -or -not $cdRoot) { Falha-Lancador 'Nao consegui localizar o repositorio do dono.' }
  $comum = Caminho $cdRoot $root
  if (-not (Test-Path $wt)) {
    git -C $root worktree prune 2>&1 | Out-Null
    New-Item -ItemType Directory -Force (Split-Path $wt -Parent) | Out-Null
    git -C $root worktree add --detach $wt origin/main 2>&1 | ForEach-Object { Log ('git: ' + $_) }
    if ($LASTEXITCODE -ne 0) { Falha-Lancador 'Nao consegui criar a worktree do robo.' }
  }
  $erroWt = Teste-Worktree $wt $comum
  if ($erroWt) { Falha-Lancador ("A pasta $wt nao e a worktree exclusiva do robo ($erroWt); nao vou limpar nada. Apague a pasta para o robo recria-la.") }
  # commit de rodada anterior que nao subiu: encaixa no GitHub, revalida e so entao envia
  $aheadTxt = @(git -C $wt rev-list --count origin/main..HEAD 2>$null)[0]
  if ($LASTEXITCODE -ne 0 -or -not ([string]$aheadTxt -match '^\d+$')) { Falha-Lancador 'git rev-list falhou na worktree do robo.' }
  if ([int]$aheadTxt -gt 0) {
    if ($SemPush) { Falha-Lancador "Ha $aheadTxt commit(s) do robo pendentes e -SemPush nao envia nada; a worktree ficou como estava." }
    Log "$aheadTxt commit(s) do robo ainda nao enviados - encaixando e revalidando"
    $shaPend = @(git -C $wt rev-parse HEAD 2>$null)[0]
    $bk = 'backup-robo-' + (Get-Date).ToString('yyyyMMdd-HHmmss')
    git -C $wt branch $bk HEAD 2>&1 | ForEach-Object { Log ('git: ' + $_) }
    $shaBk = @(git -C $wt rev-parse --verify -q $bk 2>$null)[0]
    if (-not $shaPend -or $shaBk -ne $shaPend) { Falha-Lancador "Nao consegui guardar a copia do commit pendente do robo ($bk); nada foi limpo." }
    $msgPend = (@(git -C $wt log -1 --format=%s 2>$null)[0])
    $erroEnc = Encaixar-E-Validar $wt ([string]$msgPend -match 'Comite Mensal')
    if ($erroEnc) {
      # dado velho que nao encaixa nao e publicado; a copia fica no ramo backup-robo e a rodada de hoje recomeca do GitHub
      Log "Commit pendente descartado: $erroEnc"
      Send-Ntfy 'Holding PP - commit antigo do robo descartado' ("Um commit de rodada anterior nao foi enviado ($erroEnc). Copia no ramo $bk; a rodada de hoje recomeca do GitHub.") 3 @('warning')
    } else {
      git -C $wt push origin HEAD:main 2>&1 | ForEach-Object { Log ('git: ' + $_) }
      if ($LASTEXITCODE -ne 0) { Falha-Lancador "Ha $aheadTxt commit(s) do robo nao enviados e o push falhou (credenciais?)." }
    }
    git -C $root fetch origin 2>&1 | Out-Null
  }
  git -C $wt reset --hard origin/main 2>&1 | ForEach-Object { Log ('git: ' + $_) }
  if ($LASTEXITCODE -ne 0) { Falha-Lancador 'git reset --hard na worktree do robo falhou.' }
  git -C $wt clean -fdq 2>&1 | ForEach-Object { Log ('git: ' + $_) }
  if ($LASTEXITCODE -ne 0) { Falha-Lancador 'git clean na worktree do robo falhou.' }
  # codigo unico desta rodada (arquivo fora da worktree): so o filho chamado por ESTE lancador o conhece
  # o codigo so e gravado DEPOIS do vinculo com o Job: o filho espera por ele antes de qualquer trabalho (nunca roda fora do Job)
  $tok = [guid]::NewGuid().ToString('N'); $tokArq = Join-Path (Split-Path $wt -Parent) 'rodada.token'
  Remove-Item -LiteralPath $tokArq -Force -ErrorAction SilentlyContinue
  $filho = Join-Path $wt 'varredura_noturna.ps1'
  $args2 = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', $filho, '-Modo', $Modo, '-NaWorktree', '-LogFile', $log, '-Token', $tok, '-Comum', $comum)
  if ($SemPush) { $args2 += '-SemPush' }
  # o filho e TUDO o que ele abrir (Claude, node, git) ficam num Job do Windows que morre junto com este lancador:
  # se o lancador cair, a rodada cai inteira e a trava liberada nunca deixa uma segunda rodada limpar a primeira em andamento
  try {
    Add-Type -ErrorAction Stop -TypeDefinition @'
using System; using System.Runtime.InteropServices;
public static class JobRobo {
  [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)] static extern IntPtr CreateJobObject(IntPtr a, string n);
  [DllImport("kernel32.dll", SetLastError = true)] static extern bool SetInformationJobObject(IntPtr h, int c, IntPtr i, uint l);
  [DllImport("kernel32.dll", SetLastError = true)] static extern bool AssignProcessToJobObject(IntPtr j, IntPtr p);
  [StructLayout(LayoutKind.Sequential)] struct BASIC { public long a; public long b; public uint LimitFlags; public UIntPtr c; public UIntPtr d; public uint e; public UIntPtr f; public uint g; public uint h; }
  [StructLayout(LayoutKind.Sequential)] struct IOC { public ulong a, b, c, d, e, f; }
  [StructLayout(LayoutKind.Sequential)] struct EXT { public BASIC B; public IOC I; public UIntPtr p1, p2, p3, p4; }
  public static IntPtr Criar() {
    IntPtr j = CreateJobObject(IntPtr.Zero, null); if (j == IntPtr.Zero) return IntPtr.Zero;
    EXT x = new EXT(); x.B.LimitFlags = 0x2000; int n = Marshal.SizeOf(typeof(EXT)); IntPtr p = Marshal.AllocHGlobal(n);
    try { Marshal.StructureToPtr(x, p, false); if (!SetInformationJobObject(j, 9, p, (uint)n)) return IntPtr.Zero; } finally { Marshal.FreeHGlobal(p); }
    return j;
  }
  public static bool Vincular(IntPtr j, IntPtr proc) { return AssignProcessToJobObject(j, proc); }
}
'@
  } catch { Falha-Lancador ('Nao consegui preparar o vinculo do robo com o lancador (Add-Type): ' + $_.Exception.Message) }
  $job = [JobRobo]::Criar()
  if ($job -eq [IntPtr]::Zero) { Falha-Lancador 'Nao consegui criar o Job do Windows para a rodada.' }
  $argTxt = ($args2 | ForEach-Object { if ($_ -match '[\s"]' -or $_ -eq '') { '"' + ($_ -replace '"', '\"') + '"' } else { $_ } }) -join ' '
  Log "Rodada na worktree exclusiva: $wt"
  $proc = Start-Process -FilePath 'powershell.exe' -ArgumentList $argTxt -NoNewWindow -PassThru
  if (-not [JobRobo]::Vincular($job, $proc.Handle)) { try { $proc.Kill() } catch { }; Falha-Lancador 'Nao consegui vincular a rodada ao lancador; rodada interrompida antes de comecar.' }
  [IO.File]::WriteAllText($tokArq, $tok)   # sinal ao filho: vinculo feito
  $proc.WaitForExit()
  $rcFilho = $proc.ExitCode
  Remove-Item -LiteralPath $tokArq -Force -ErrorAction SilentlyContinue
  try { $trava.ReleaseMutex() } catch { }
  exit $rcFilho
}

# ---------- etapa 2 (RODADA): so dentro da worktree exclusiva, so com a trava do lancador ativa ----------
$trava = New-Object System.Threading.Mutex($false, 'Global\HoldingPP-Robo')
$livre = $false; try { $livre = $trava.WaitOne(0) } catch [System.Threading.AbandonedMutexException] { $livre = $true }
if ($livre) { try { $trava.ReleaseMutex() } catch { }; Log 'Rodada chamada sem o lancador - abortando'; Send-Ntfy 'Holding PP - robo falhou' 'A rodada so roda chamada pelo lancador (varredura_noturna.ps1 na pasta do repositorio). Nada foi alterado.' 4 @('warning'); exit 1 }
$tokArq = Join-Path (Split-Path $root -Parent) 'rodada.token'
# espera o sinal do lancador (codigo gravado so depois do vinculo com o Job), ate 120 s; antes disso nada e feito
$tokOk = $false
for ($i = 0; $i -lt 240 -and -not $tokOk; $i++) { try { $tokOk = [bool]$Token -and (Test-Path $tokArq) -and ([IO.File]::ReadAllText($tokArq).Trim() -eq $Token) } catch { $tokOk = $false }; if (-not $tokOk) { Start-Sleep -Milliseconds 500 } }
if (-not $tokOk) { Log 'Rodada sem o codigo do lancador atual - abortando'; Send-Ntfy 'Holding PP - robo falhou' 'A rodada so roda chamada pelo lancador em andamento. Nada foi alterado.' 4 @('warning'); exit 1 }
if (-not $Comum) { Log 'Rodada sem o repositorio esperado - abortando'; exit 1 }
$erroWt = Teste-Worktree $root $Comum
if ($erroWt) { Log "Rodada fora da worktree exclusiva ($erroWt) - abortando"; Send-Ntfy 'Holding PP - robo falhou' 'A rodada so roda na worktree exclusiva do robo. Nada foi alterado.' 4 @('warning'); exit 1 }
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
      $erroEnc = Encaixar-E-Validar $root ($Modo -eq 'mensal')
      if ($erroEnc) { Falha-Publicar ("O GitHub mudou durante a rodada e o commit nao foi enviado: $erroEnc. Ficou na worktree do robo; a proxima rodada tenta de novo.") }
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
