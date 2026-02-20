import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'stock_manager.settings')
django.setup()

from django.contrib.auth.models import User

# Check if admin user exists
if User.objects.filter(username='admin').exists():
    print('Admin user already exists')
    # Update password just in case
    user = User.objects.get(username='admin')
    user.set_password('admin123')
    user.save()
    print('Password updated to: admin123')
else:
    # Create new admin user
    User.objects.create_superuser('admin', 'admin@example.com', 'admin123')
    print('Admin user created successfully')
    print('Username: admin')
    print('Password: admin123')
