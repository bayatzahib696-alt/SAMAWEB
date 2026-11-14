@echo off
setlocal
cd /d "%~dp0"
echo.
echo ========================================
echo   SAMA - Local VS Code Launch
echo ========================================
echo.
if not exist ".env.local" (
  echo [SETUP NEEDED] .env.local was not found.
  echo Copy .env.example to .env.local and add your Supabase URL and publishable key.
  echo.
)
if not exist "node_modules" (
  echo Installing packages for the first time...
  call npm install
  if errorlevel 1 goto :error
)
echo Starting SAMA at http://localhost:5173 ...
call npm run dev
exit /b %errorlevel%
:error
echo.
echo SAMA could not start. Read the error above.
pause
exit /b 1
