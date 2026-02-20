import os
import sys
import django

# Setup Django
sys.path.append(os.path.join(os.getcwd(), 'backend'))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.urls import get_resolver

def list_urls(lis, acc=''):
    for entry in lis:
        if hasattr(entry, 'url_patterns'):
            yield from list_urls(entry.url_patterns, acc + str(entry.pattern))
        else:
            yield acc + str(entry.pattern)

print("=== REGISTERED URLS ===")
for url in list_urls(get_resolver().url_patterns):
    print(url)
