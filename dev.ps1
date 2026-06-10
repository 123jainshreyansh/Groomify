Write-Host "Stopping all Node.js processes..." -ForegroundColor Yellow
taskkill /F /IM node.exe 2>$null
Start-Sleep -Seconds 1

Write-Host "Clearing Next.js dev lock file..." -ForegroundColor Yellow
Remove-Item -Recurse -Force ".next\dev" -ErrorAction SilentlyContinue

Write-Host "Starting dev server..." -ForegroundColor Green
npm run dev
