@echo off
cls
echo ============================================================
echo          BACKEND CONNECTION DIAGNOSTIC
echo ============================================================
echo.
echo Checking if backend is running...
echo.

curl http://localhost:8000/api/categories/ 2>nul

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ============================================================
    echo   ERROR: Backend is NOT running!
    echo ============================================================
    echo.
    echo SOLUTION:
    echo 1. Open a NEW terminal/command prompt
    echo 2. Run these commands:
    echo.
    echo    cd "c:\Users\Dell 5490T\Desktop\new project\backend"
    echo    python manage.py runserver
    echo.
    echo 3. Keep that terminal OPEN
    echo 4. Then try again
    echo.
    echo ============================================================
) else (
    echo.
    echo ============================================================
    echo   SUCCESS: Backend is running!
    echo ============================================================
    echo.
    echo The API is responding. Check the response above.
    echo.
)

echo.
pause
