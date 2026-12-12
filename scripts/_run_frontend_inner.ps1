param(
    [Parameter(Mandatory=$false)][string]$LogFile = "frontend.log"
)
$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath (Join-Path $repoRoot "frontend")
& npm.cmd run dev *>&1 |
    Out-File -FilePath ("..\" + $LogFile) -Encoding utf8 -Append
