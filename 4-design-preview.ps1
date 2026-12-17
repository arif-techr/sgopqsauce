# Design preview with no Shopify login: serves this folder at http://127.0.0.1:8080/preview/
# Uses the staging images in claude/. Press Ctrl+C to stop.
Set-Location $PSScriptRoot
Start-Process "http://127.0.0.1:8080/preview/"
npx --yes http-server . -p 8080 -c-1 -a 127.0.0.1
