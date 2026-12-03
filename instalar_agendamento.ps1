# instalar_agendamento.ps1 - registra o robo das 18:30 (seg-sex) no Agendador de Tarefas do Windows
# Uso: powershell -ExecutionPolicy Bypass -File instalar_agendamento.ps1
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$script = Join-Path $root 'varredura_noturna.ps1'
$nome = 'HoldingPP-Varredura-1830'
$acao = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument ('-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + $script + '"') -WorkingDirectory $root
$gat = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Monday, Tuesday, Wednesday, Thursday, Friday -At '18:30'
$cfg = New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Hours 2) -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName $nome -Action $acao -Trigger $gat -Settings $cfg -Description 'Holding Paulo Passos: cobertura diaria 18:30 e Comite Mensal no dia 25 (Claude Code headless).' -Force | Out-Null
Get-ScheduledTask -TaskName $nome | Get-ScheduledTaskInfo | Select-Object TaskName, NextRunTime
