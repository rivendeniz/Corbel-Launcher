@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
if not exist "node_modules\wrangler\bin\wrangler.js" (
  call npm.cmd ci --no-audit --no-fund
  if errorlevel 1 goto done
)
node deploy.mjs
:done
pause
