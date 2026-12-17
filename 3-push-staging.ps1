# Uploads this theme to the store as an UNPUBLISHED theme named "Q Sauce 2026 - Staging".
# Customers keep seeing the live theme. The output gives you a private preview link.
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
$name = "Q Sauce 2026 - Staging"
$exists = shopify theme list --store f89458-36.myshopify.com --name "$name" 2>$null | Select-String $name
if ($exists) { shopify theme push -e staging }
else { shopify theme push --store f89458-36.myshopify.com --unpublished --theme "$name" }
