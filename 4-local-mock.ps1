# Local preview at http://127.0.0.1:9293 with sample products and a mock cart. Press Ctrl+C to stop.
Set-Location "$PSScriptRoot\claude\local-preview"
if (-not (Test-Path node_modules)) {
  npm.cmd ci
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}
Start-Process "http://127.0.0.1:9293"
node server.mjs
