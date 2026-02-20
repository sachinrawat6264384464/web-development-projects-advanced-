import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.core.management import call_command
from core.models import User, Plan

def setup_db():
    print("Running migrations...")
    call_command('makemigrations', 'core')
    call_command('migrate')

    print("Checking users...")
    users_to_create = [
        {'username': 'admin@test.com', 'email': 'admin@test.com', 'password': 'admin123', 'role': 'admin', 'name': 'Admin'},
        {'username': 'testuser', 'email': 'testuser@example.com', 'password': '12345', 'role': 'admin', 'name': 'Test User'}
    ]
    
    for u_data in users_to_create:
        if not User.objects.filter(username=u_data['username']).exists():
            print(f"Creating user: {u_data['username']}")
            User.objects.create_superuser(
                username=u_data['username'],
                email=u_data['email'],
                password=u_data['password'],
                role=u_data['role'],
                first_name=u_data['name']
            )
        else:
            print(f"User {u_data['username']} already exists. Updating...")
            u = User.objects.get(username=u_data['username'])
            u.set_password(u_data['password'])
            u.role = u_data['role']
            u.is_active = True
            u.is_staff = True
            u.is_superuser = True
            u.save()

    print("Seeding plans...")
    if not Plan.objects.exists():
        Plan.objects.create(name='Basic Gym', duration='Monthly', price=1000, description='Basic gym access')
        Plan.objects.create(name='Premium Gym', duration='Quarterly', price=2500, description='Full gym + spa access')
        Plan.objects.create(name='VIP Salon', duration='Monthly', price=5000, description='Unlimited haircuts and treatments')
        print("Plans seeded.")

if __name__ == '__main__':
    setup_db()
