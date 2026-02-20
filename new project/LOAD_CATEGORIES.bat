@echo off
echo ========================================
echo   Adding Categories to Database
echo ========================================
echo.

cd backend

echo Loading categories from fixture file...
python manage.py loaddata categories_fixture.json

echo.
echo ========================================
echo   Done! Categories Added Successfully
echo ========================================
echo.
echo You can now:
echo 1. Go to /products page
echo 2. Click "Add Product"
echo 3. Select category from dropdown
echo.
pause
