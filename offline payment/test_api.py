import requests

urls = [
    'http://127.0.0.1:8000/ping/',
    'http://127.0.0.1:8000/api/inventory/products/',
    'http://127.0.0.1:8000/api/inventory/products',
    'http://127.0.0.1:8000/admin/',
]

print("=== STARTING API TEST ===")
for url in urls:
    try:
        r = requests.get(url, timeout=5)
        print(f"URL: {url} -> Status: {r.status_code}")
    except Exception as e:
        print(f"URL: {url} -> FAILED: {e}")
