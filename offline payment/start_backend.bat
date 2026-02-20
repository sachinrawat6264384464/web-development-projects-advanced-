@echo off
echo ========================================
echo FIXING BACKEND - COMPLETE RESET
echo ========================================

cd backend

echo.
echo [1/4] Stopping any running Python servers...
taskkill /F /IM python.exe /T 2>nul

echo.
echo [2/4] Deleting old database...
if exist db.sqlite3 del db.sqlite3

echo.
echo [3/4] Running migrations...
"C:\Program Files\Python312\python.exe" manage.py makemigrations
"C:\Program Files\Python312\python.exe" manage.py migrate

echo.
echo [4/4] Starting Django server on port 8003...
echo.
echo ========================================
echo SERVER IS STARTING...
echo Press Ctrl+C to stop the server
echo ========================================
echo.
"C:\Program Files\Python312\python.exe" manage.py runserver 8003
