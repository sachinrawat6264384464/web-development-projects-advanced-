import os
import sys
import subprocess
from pathlib import Path

def run_cmd(cmd):
    print(f"Running: {cmd}")
    try:
        result = subprocess.run(cmd, shell=True, check=True, capture_output=True, text=True)
        print(result.stdout)
        return True
    except subprocess.CalledProcessError as e:
        print(f"Error: {e.stderr}")
        return False

def setup():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    print(f"Working directory: {os.getcwd()}")
    
    # Install dependencies
    run_cmd("pip install django djangorestframework django-cors-headers djangorestframework-simplejwt")
    
    # Force delete files
    files_to_del = ['server.js', 'package.json', 'setup_db.py', 'test_redir.txt', 'install_log.txt']
    for f in files_to_del:
        if os.path.exists(f):
            try:
                os.remove(f)
                print(f"Deleted {f}")
            except:
                print(f"Could not delete {f}")

    # Initialize Django
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
    import django
    django.setup()
    
    from django.core.management import call_command
    from core.models import User, Plan
    
    print("Making migrations...")
    call_command('makemigrations', 'core')
    print("Migrating...")
    call_command('migrate')
    
    print("Seeding...")
    if not User.objects.filter(username='admin@test.com').exists():
        User.objects.create_superuser('admin@test.com', 'admin@test.com', 'admin123', role='admin', first_name='Admin')
        print("Admin created")
        
    if not Plan.objects.exists():
        Plan.objects.create(name='Basic Gym', duration='Monthly', price=1000, description='Basic gym access')
        Plan.objects.create(name='Premium Gym', duration='Quarterly', price=2500, description='Full gym + spa access')
        Plan.objects.create(name='VIP Salon', duration='Monthly', price=5000, description='Unlimited haircuts and treatments')
        print("Plans seeded")

if __name__ == "__main__":
    setup()
