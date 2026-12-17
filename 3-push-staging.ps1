# Uploads this theme to the store as an UNPUBLISHED theme named "Q Sauce 2026 - Staging".
# Customers keep seeing the live theme. The output gives you a private preview link.
Set-Location $PSScriptRoot
$name = "Q Sauce 2026 - Staging"
$exists = shopify theme list --store f89458-36.myshopify.com --name "$name" 2>$null | Select-String $name
if ($exists) { shopify theme push -e staging }
else { shopify theme push --store f89458-36.myshopify.com --unpublished --theme "$name" }
