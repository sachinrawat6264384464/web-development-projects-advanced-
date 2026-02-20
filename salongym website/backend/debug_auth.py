import os
import django
from django.contrib.auth import authenticate

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from core.models import User
from rest_framework_simplejwt.tokens import RefreshToken
from core.serializers import UserSerializer

def debug_login():
    email = 'admin@test.com'
    password = 'admin123'
    
    print(f"Testing login for {email}...")
    user = authenticate(username=email, password=password)
    
    if user:
        print("Authentication successful!")
        try:
            refresh = RefreshToken.for_user(user)
            token = str(refresh.access_token)
            print("Token generation successful!")
            
            data = UserSerializer(user).data
            print("Serialization successful!")
            print("User data:", data)
            
        except Exception as e:
            print(f"Error during token/serialization: {type(e).__name__}: {str(e)}")
            import traceback
            traceback.print_exc()
    else:
        print("Authentication failed (check credentials or is_active status)")
        exists = User.objects.filter(username=email).exists()
        print(f"User exists in DB: {exists}")
        if exists:
            u = User.objects.get(username=email)
            print(f"User is_active: {u.is_active}")
            print(f"User is_staff: {u.is_staff}")
            print(f"User is_superuser: {u.is_superuser}")

if __name__ == "__main__":
    debug_login()
