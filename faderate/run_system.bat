@echo off
echo Starting Federated Learning System...

echo [1/2] Starting Django Backend...
start cmd /k "cd backend && call venv\Scripts\activate.bat && python manage.py migrate && python manage.py runserver"

echo [2/2] Starting React Frontend...
start cmd /k "cd frontend && npm run dev"

echo System Started! 
echo Backend: http://127.0.0.1:8000
echo Frontend: http://localhost:5173
