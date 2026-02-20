@echo off
echo Creating Django Admin User...
echo.
cd backend
python create_admin.py
echo.
echo Done! You can now login with:
echo Username: admin
echo Password: admin123
pause
