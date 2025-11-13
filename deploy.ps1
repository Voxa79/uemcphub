# EU MCP Servers Deployment Script for Windows

Write-Host "Building all MCP servers..." -ForegroundColor Green
npm run build:all

if ($LASTEXITCODE -ne 0) {
  Write-Host "Build failed. Exiting." -ForegroundColor Red
  exit 1
}

# Start all servers
Write-Host "Starting all MCP servers..." -ForegroundColor Green
npm run start:all