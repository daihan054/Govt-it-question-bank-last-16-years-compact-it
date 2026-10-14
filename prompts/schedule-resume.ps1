# schedule-resume.ps1 - install the 30-minute auto-resume poll.
#
# Registers a RECURRING Windows scheduled task that runs auto-resume.ps1 every
# 30 minutes, forever, until the work is finished (at which point auto-resume.ps1
# unregisters the task itself).
#
#   every 30 minutes {
#       hit Claude in the background
#       if Claude says the session is limited -> do nothing, retry in 30 minutes
#       else                                  -> resume the task where it paused
#   }
#
# The task lives on disk in the OS scheduler, so it keeps firing even when Claude
# has exited, VSCode is closed, or the machine has been rebooted - which is the
# whole reason CronCreate could not do this job.
#
# Install (run once):
#   powershell -ExecutionPolicy Bypass -File prompts\schedule-resume.ps1
# Remove:
#   powershell -ExecutionPolicy Bypass -File prompts\schedule-resume.ps1 -Remove

param(
    [switch]$Remove,
    [int]$EveryMinutes = 30,
    [string]$TaskName = 'ClaudeAutoResume'
)

$ErrorActionPreference = 'Stop'

$Repo   = 'E:\Govt job\Daihan GOVT Job\last 16 years question'
$Script = Join-Path $Repo 'prompts\auto-resume.ps1'

if ($Remove) {
    Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction SilentlyContinue
    Write-Output "REMOVED task '$TaskName'."
    exit 0
}

if (-not (Test-Path $Script)) { Write-Error "missing $Script"; exit 1 }

Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction SilentlyContinue

# -File (not -Command) so no quoting of the inner script can break the run.
$action = New-ScheduledTaskAction -Execute 'powershell.exe' `
    -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$Script`"" `
    -WorkingDirectory $Repo

# First tick one full interval from now (so it never collides with a session that
# is working right this moment), then every $EveryMinutes for a year.
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes($EveryMinutes) `
    -RepetitionInterval (New-TimeSpan -Minutes $EveryMinutes) `
    -RepetitionDuration (New-TimeSpan -Days 365)

# -StartWhenAvailable catches up if the PC was asleep at a tick;
# -MultipleInstances IgnoreNew never lets two ticks run at once.
$settings = New-ScheduledTaskSettingsSet `
    -StartWhenAvailable `
    -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
    -MultipleInstances IgnoreNew `
    -ExecutionTimeLimit (New-TimeSpan -Hours 11)

Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger `
    -Settings $settings `
    -Description 'Every 30 min: resume the hand-note mermaid replacement unless the session is still limited.' | Out-Null

$t = Get-ScheduledTask -TaskName $TaskName
$i = Get-ScheduledTaskInfo -TaskName $TaskName
Write-Output ("INSTALLED  task={0}  state={1}  every={2}min  nextRun={3}" -f $TaskName, $t.State, $EveryMinutes, $i.NextRunTime)
Write-Output ("log: {0}" -f (Join-Path $Repo 'prompts\auto-resume.log'))
