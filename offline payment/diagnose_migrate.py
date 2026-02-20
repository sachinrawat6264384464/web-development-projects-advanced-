import subprocess
import os

python_exe = r"C:\Program Files\Python312\python.exe"
manage_py = os.path.join(os.getcwd(), 'backend', 'manage.py')

with open('migration_log.txt', 'w') as f:
    f.write("--- CHECKING MIGRATIONS ---\n")
    try:
        # Check permissions/listing
        mig_dir = os.path.join(os.getcwd(), 'backend', 'inventory', 'migrations')
        f.write(f"Migration dir: {mig_dir}\n")
        f.write(f"Exists: {os.path.exists(mig_dir)}\n")
        if os.path.exists(mig_dir):
            f.write(f"Contents: {os.listdir(mig_dir)}\n")
        
        # Run makemigrations
        result = subprocess.run(
            [python_exe, manage_py, 'makemigrations', 'inventory'],
            capture_output=True, text=True, cwd=os.path.join(os.getcwd(), 'backend')
        )
        f.write("\nCMD: makemigrations inventory\n")
        f.write(f"STDOUT: {result.stdout}\n")
        f.write(f"STDERR: {result.stderr}\n")
        
        # Run migrate
        result = subprocess.run(
            [python_exe, manage_py, 'migrate', 'inventory'],
            capture_output=True, text=True, cwd=os.path.join(os.getcwd(), 'backend')
        )
        f.write("\nCMD: migrate inventory\n")
        f.write(f"STDOUT: {result.stdout}\n")
        f.write(f"STDERR: {result.stderr}\n")

    except Exception as e:
        f.write(f"EXCEPTION: {e}\n")
