@echo off
setlocal
cd /d "%~dp0"
echo Building SAMA for production...
if not exist "node_modules" call npm install
if errorlevel 1 goto :error
call npm run build
if errorlevel 1 goto :error
echo.
echo SUCCESS: Production files are in the dist folder.
pause
exit /b 0
:error
echo.
echo BUILD FAILED. Read the error above.
pause
exit /b 1
