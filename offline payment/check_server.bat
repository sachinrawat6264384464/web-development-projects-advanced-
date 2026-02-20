@echo off
echo Checking if Django server is running on port 8000...
netstat -ano | findstr :8000
echo.
echo If you see output above, the server is running.
echo If not, you need to start it with run_server.bat
pause
