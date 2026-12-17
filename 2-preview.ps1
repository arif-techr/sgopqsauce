# Local preview at http://127.0.0.1:9292 with live reload, using your real store data.
# The first run opens a browser window for Shopify login. Press Ctrl+C to stop.
Set-Location $PSScriptRoot
# Optional: if a file named .env sits next to this script with a line
#   SHOPIFY_CLI_THEME_TOKEN=shptka_xxxxx
# (a Theme Access password), it is used and no browser login is needed.
$envFile = Join-Path $PSScriptRoot ".env"
if (Test-Path $envFile) {
  Get-Content $envFile | Where-Object { $_ -match '^\s*([A-Z_]+)\s*=\s*(.+)$' } | ForEach-Object {
    [Environment]::SetEnvironmentVariable($Matches[1], $Matches[2].Trim(), "Process")
  }
  if ($env:SHOPIFY_CLI_THEME_TOKEN) { Write-Host "Using Theme Access password from .env" -ForegroundColor Cyan }
}
shopify theme dev -e dev
