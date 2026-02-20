import os
import sys

# Define App Paths
inventory_mig = os.path.join('backend', 'inventory', 'migrations')
billing_mig = os.path.join('backend', 'billing', 'migrations')

# Create Directories
os.makedirs(inventory_mig, exist_ok=True)
os.makedirs(billing_mig, exist_ok=True)

# Create __init__.py
with open(os.path.join(inventory_mig, '__init__.py'), 'w') as f:
    pass
with open(os.path.join(billing_mig, '__init__.py'), 'w') as f:
    pass

print(f"Created migration directories verified.")

# Run Migrations
import subprocess

python_exe = r"C:\Program Files\Python312\python.exe"
manage_py = os.path.join('backend', 'manage.py')

cmds = [
    [python_exe, manage_py, 'makemigrations', 'inventory'],
    [python_exe, manage_py, 'makemigrations', 'billing'],
    [python_exe, manage_py, 'migrate']
]

for cmd in cmds:
    print(f"Running: {' '.join(cmd)}")
    subprocess.check_call(cmd)

print("Database Setup Complete!")
