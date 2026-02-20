import os
import shutil
import subprocess
import sys

# Paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.join(BASE_DIR, 'backend')
DB_FILE = os.path.join(BACKEND_DIR, 'db.sqlite3')
PYTHON_EXE = r"C:\Program Files\Python312\python.exe"
MANAGE_PY = os.path.join(BACKEND_DIR, 'manage.py')

def run_cmd(args, cwd=BACKEND_DIR):
    print(f"Running: {' '.join(args)}")
    subprocess.check_call(args, cwd=cwd)

def clean_migrations(app_name):
    mig_dir = os.path.join(BACKEND_DIR, app_name, 'migrations')
    if os.path.exists(mig_dir):
        print(f"Cleaning migrations for {app_name}...")
        shutil.rmtree(mig_dir)
    os.makedirs(mig_dir)
    with open(os.path.join(mig_dir, '__init__.py'), 'w') as f:
        pass

print("=== STARTING ULTIMATE REPAIR ===")

# 1. Delete Database
if os.path.exists(DB_FILE):
    print("Deleting old database...")
    try:
        os.remove(DB_FILE)
    except PermissionError:
        print("ERROR: Cannot delete db.sqlite3. STOP THE SERVER FIRST!")
        sys.exit(1)

# 2. Reset Migrations
clean_migrations('inventory')
clean_migrations('billing')
clean_migrations('core')

# 3. Create Migrations
run_cmd([PYTHON_EXE, MANAGE_PY, 'makemigrations', 'core'])
run_cmd([PYTHON_EXE, MANAGE_PY, 'makemigrations', 'inventory'])
run_cmd([PYTHON_EXE, MANAGE_PY, 'makemigrations', 'billing'])

# 4. Migrate
run_cmd([PYTHON_EXE, MANAGE_PY, 'migrate'])

print("\n=== REPAIR COMPLETE ===")
print("Please restart your Django server now.")
