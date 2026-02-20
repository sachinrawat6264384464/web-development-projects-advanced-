import os
import django
from django.core.management import execute_from_command_line

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'school_management.settings')
django.setup()

from school_app.models import SchoolUser

def setup():
    print("Applying migrations...")
    execute_from_command_line(['manage.py', 'makemigrations', 'school_app'])
    execute_from_command_line(['manage.py', 'migrate'])

    print("Checking for admin user...")
    if not SchoolUser.objects.filter(username='admin').exists():
        SchoolUser.objects.create_superuser(
            username='admin',
            email='admin@school.com',
            password='admin',
            role='ADMIN'
        )
        print("Admin user 'admin' created with password 'admin'")
    else:
        print("Admin user already exists")

if __name__ == "__main__":
    setup()
