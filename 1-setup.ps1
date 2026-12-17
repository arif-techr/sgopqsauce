# One-time setup: checks Node.js and Git, then installs Shopify CLI.
Write-Host "Checking Node.js..." -ForegroundColor Cyan
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "Node.js is missing. Installing Node.js LTS with winget..." -ForegroundColor Yellow
  winget install -e --id OpenJS.NodeJS.LTS
  Write-Host "Close this window, open a new PowerShell, and run 1-setup.ps1 again." -ForegroundColor Yellow
  exit
}
node -v
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Host "Git is missing. Installing Git..." -ForegroundColor Yellow
  winget install -e --id Git.Git
}
Write-Host "Installing Shopify CLI..." -ForegroundColor Cyan
npm install -g @shopify/cli@latest
shopify version
Write-Host "Done. Next: run 2-preview.ps1" -ForegroundColor Green
