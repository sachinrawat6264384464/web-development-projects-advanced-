@echo off
echo STOPPING SERVER IF RUNNING...
taskkill /F /IM python.exe /T 2>nul

echo.
echo DELETING GLITCHED DATABASE...
if exist "backend\db.sqlite3" del "backend\db.sqlite3"

echo.
echo REBUILDING DATABASE TABLES...
"C:\Program Files\Python312\python.exe" "backend\manage.py" makemigrations core
"C:\Program Files\Python312\python.exe" "backend\manage.py" migrate

echo.
echo CREATING SETUP DATA (Optional)...
"C:\Program Files\Python312\python.exe" "backend\manage.py" createsuperuser --username admin --email admin@example.com --noinput 2>nul
"C:\Program Files\Python312\python.exe" "backend\manage.py" shell -c "from django.contrib.auth import get_user_model; User=get_user_model(); u=User.objects.get(username='admin'); u.set_password('admin'); u.save()" 2>nul

echo.
echo ==========================================
echo DATABASE FIXED. PLEASE RESTART SERVER NOW.
echo ==========================================
pause
