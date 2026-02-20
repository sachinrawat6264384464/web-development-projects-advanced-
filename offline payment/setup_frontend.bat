@echo off
echo Creating Frontend...
if exist frontend rmdir /s /q frontend
call npx -y create-vite@latest frontend --template react
if %errorlevel% neq 0 exit /b %errorlevel%

echo DONE > frontend_done.txt
