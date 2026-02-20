@echo off
echo Installing Django...
python -m pip install django django-cors-headers djangorestframework
if %errorlevel% neq 0 exit /b %errorlevel%

echo Creating Project...
if exist backend rmdir /s /q backend
python -m django startproject backend
if %errorlevel% neq 0 exit /b %errorlevel%

echo DONE > backend_done.txt
