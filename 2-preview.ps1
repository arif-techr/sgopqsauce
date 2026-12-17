# Local preview at http://127.0.0.1:9292 with live reload, using your real store data.
# The first run opens a browser window for Shopify login. Press Ctrl+C to stop.
Set-Location $PSScriptRoot
shopify theme dev -e dev
