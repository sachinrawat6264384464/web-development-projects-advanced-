import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from core.models import User

users = list(User.objects.values_list('username', flat=True))
with open('db_users.txt', 'w') as f:
    f.write(f"Total Users: {len(users)}\n")
    f.write("User List:\n")
    for u in users:
        f.write(f"- {u}\n")

print("Dumped user list to db_users.txt")
