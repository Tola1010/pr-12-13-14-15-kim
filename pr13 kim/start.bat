@echo off
cd /d "%~dp0"
where npm >nul 2>nul
if errorlevel 1 (
  echo npm was not found. Install Node.js LTS, then reopen this folder.
  pause
  exit /b 1
)
if not exist node_modules call npm install
if errorlevel 1 exit /b 1
call npm run dev
