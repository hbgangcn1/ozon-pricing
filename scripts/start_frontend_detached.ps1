param(
    [Parameter(Mandatory=$false)][string]$LogFile = "frontend.log"
)
$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $repoRoot
if (Test-Path -LiteralPath $LogFile) { Remove-Item -LiteralPath $LogFile -Force }
$proc = Start-Process -FilePath "powershell.exe" `
    -ArgumentList "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", ".\scripts\_run_frontend_inner.ps1", "-LogFile", $LogFile `
    -WindowStyle Hidden `
    -PassThru
"frontend_launcher_pid=$($proc.Id)"
"started_at=$(Get-Date -Format HH:mm:ss)"
