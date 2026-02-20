@echo off
cd backend
"C:\Program Files\Python312\python.exe" manage.py makemigrations inventory
"C:\Program Files\Python312\python.exe" manage.py makemigrations billing
"C:\Program Files\Python312\python.exe" manage.py migrate
echo Migrations Applied.
