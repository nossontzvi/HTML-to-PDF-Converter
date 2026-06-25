@echo off
setlocal
cd /d "%~dp0"

echo Checking dependencies...
if not exist "node_modules" (
    echo Installing required libraries...
    npm install
)

echo.
node convert.js
echo.

echo ----------------------------------------
echo Process finished. Press any key to close this window.
pause >nul
