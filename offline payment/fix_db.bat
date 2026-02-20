@echo off
cd backend
"C:\Program Files\Python312\python.exe" manage.py makemigrations
"C:\Program Files\Python312\python.exe" manage.py migrate
echo Database repair complete.
