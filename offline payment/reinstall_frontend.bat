@echo off
cd frontend
echo Cleaning old installation...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json

echo Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo npm install failed.
    pause
    exit /b %errorlevel%
)

echo Starting dev server...
call npm run dev
