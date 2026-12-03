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

# ---- Radar de Renda Fixa 10h15 (seg-sex): Tesouro Direto + guia do mercado secundario BTG/AUVP ----
$scriptRf = Join-Path $root 'radar_renda_fixa_10h15.ps1'
$acaoRf = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument ('-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + $scriptRf + '"') -WorkingDirectory $root
$gatRf = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Monday, Tuesday, Wednesday, Thursday, Friday -At '10:15'
$cfgRf = New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Minutes 30) -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName 'HoldingPP-RadarRF-1015' -Action $acaoRf -Trigger $gatRf -Settings $cfgRf -Description 'Holding Paulo Passos: radar diario de Renda Fixa 10h15 (Tesouro + guia do secundario BTG/AUVP) via ntfy.' -Force | Out-Null
Get-ScheduledTask -TaskName 'HoldingPP-RadarRF-1015' | Get-ScheduledTaskInfo | Select-Object TaskName, NextRunTime