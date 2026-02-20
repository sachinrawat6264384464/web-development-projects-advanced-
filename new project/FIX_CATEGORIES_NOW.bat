@echo off
cls
echo ============================================================
echo          CATEGORY FIX - Direct Database Method
echo ============================================================
echo.
echo This will add categories directly to the database.
echo.
pause

cd backend

echo.
echo Running script...
echo.

python add_categories_direct.py

echo.
echo ============================================================
echo.
echo Next steps:
echo 1. Make sure backend is running (python manage.py runserver)
echo 2. Make sure frontend is running (npm run dev)
echo 3. Open browser and refresh the page
echo 4. Go to /products and click Add Product
echo 5. Category dropdown should now have options!
echo.
echo ============================================================
pause
