import os
import sys
import django
from django.conf import settings
from django.core.management import call_command

# Setup Django environment
sys.path.append(os.path.join(os.getcwd(), 'backend'))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

print("--- STARTING MIGRATIONS ---")
try:
    print("Making migrations for 'inventory'...")
    call_command('makemigrations', 'inventory')
    
    print("Making migrations for 'billing'...")
    call_command('makemigrations', 'billing')
    
    print("Applying migrations...")
    call_command('migrate')
    
    print("--- SUCCESS ---")
except Exception as e:
    print(f"--- ERROR: {e} ---")
