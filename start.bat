@echo off
echo.
echo  ====================================
echo   Mental Well-Being App - Starting
echo  ====================================
echo.

:: Check Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
  echo  ERROR: Node.js is not installed or not found in PATH.
  echo  Please download and install it from: https://nodejs.org
  echo  Choose the "LTS" version.
  echo.
  pause
  exit /b 1
)

echo  Node.js found: 
node --version
echo.

:: Check if node_modules exists
if not exist "node_modules" (
  echo  Installing dependencies for the first time...
  echo  This may take a few minutes. Please wait...
  echo.
  npm install
  if errorlevel 1 (
    echo.
    echo  ERROR: npm install failed. See error above.
    echo.
    pause
    exit /b 1
  )
  echo.
)

echo  Starting app...
echo  - Backend (database): http://localhost:3001
echo  - Frontend (app):     http://localhost:5173
echo.
echo  Open http://localhost:5173 in your browser.
echo  Press Ctrl+C to stop.
echo.

npm run start
if errorlevel 1 (
  echo.
  echo  ERROR: App failed to start. See error above.
  echo.
  pause
)