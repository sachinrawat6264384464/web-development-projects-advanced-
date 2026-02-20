@echo off
echo Creating backend directory...
if not exist "backend" mkdir backend

echo Initializing Django project...
cd backend
echo Installing dependencies...
pip install django django-cors-headers djangorestframework
if %errorlevel% neq 0 (
    echo Failed pip install
    exit /b %errorlevel%
)
echo Starting project...
django-admin startproject backend .
if %errorlevel% neq 0 (
    echo Failed startproject
    exit /b %errorlevel%
)
cd ..

echo Creating frontend...
if not exist "frontend" (
    echo Running create-vite...
    call npx -y create-vite@latest frontend --template react
    if %errorlevel% neq 0 (
        echo Failed create-vite
        exit /b %errorlevel%
    )
)

echo Installing frontend dependencies...
cd frontend
call npm install
cd ..

echo Setup Complete.
