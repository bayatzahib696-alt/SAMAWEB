@echo off
setlocal
cd /d "%~dp0"
echo.
echo ========================================
echo   SAMA - Vercel Production Deploy
echo ========================================
echo.
if not exist "node_modules" (
  echo Installing project packages...
  call npm install
  if errorlevel 1 goto :error
)
call npm run build
if errorlevel 1 goto :error
echo.
echo Local build passed. Starting Vercel CLI...
echo If this is your first time, Vercel will ask you to log in and link the project.
call npx vercel --prod
if errorlevel 1 goto :error
echo.
echo SAMA deployment command completed.
pause
exit /b 0
:error
echo.
echo DEPLOY FAILED. Read the error above.
pause
exit /b 1
