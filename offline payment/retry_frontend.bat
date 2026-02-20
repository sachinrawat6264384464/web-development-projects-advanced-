@echo off
if exist frontend rmdir /s /q frontend
echo Running create-vite...
call npx -y create-vite@latest frontend --template react > frontend_out.txt 2> frontend_err.txt
echo Done create-vite
