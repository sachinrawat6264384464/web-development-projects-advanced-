import requests
try:
    response = requests.get('http://127.0.0.1:8000/api/inventory/products/')
    print(f"Status Code: {response.status_code}")
    if response.status_code == 500:
        print("Error Content:")
        print(response.text) # This will print the Django traceback HTML/Text
    else:
        print("Response OK or other error:")
        print(response.text[:500])
except Exception as e:
    print(f"Failed to connect: {e}")
