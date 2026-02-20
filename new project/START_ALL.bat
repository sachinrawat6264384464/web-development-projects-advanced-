@echo off
cls
echo ============================================================
echo          START BOTH SERVERS - EASY METHOD
echo ============================================================
echo.
echo This will start BOTH backend and frontend servers.
echo.
echo Two new windows will open:
echo   1. Backend Server (Django)
echo   2. Frontend Server (React/Vite)
echo.
echo KEEP BOTH WINDOWS OPEN!
echo.
pause

echo.
echo Starting Backend Server...
start "Backend Server - Django" cmd /k "cd /d "%~dp0backend" && python manage.py runserver"

timeout /t 3 >nul

echo Starting Frontend Server...
start "Frontend Server - React" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo.
echo ============================================================
echo   Servers Started!
echo ============================================================
echo.
echo Two new windows have opened:
echo   - Backend Server (port 8000)
echo   - Frontend Server (port 5173)
echo.
echo KEEP BOTH WINDOWS OPEN!
echo.
echo Now open your browser and go to:
echo   http://localhost:5173
echo.
echo ============================================================
pause
