import os
import django
import json
from rest_framework.test import APIRequestFactory

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from inventory.views import ProductViewSet

def test_add_product():
    print("\nTesting Product POST:")
    factory = APIRequestFactory()
    view = ProductViewSet.as_view({'post': 'create'})
    data = {
        'sku': 'TEST-SKU-1',
        'name': 'Test Product',
        'category': 'RING',
        'metal_type': 'GOLD',
        'purity': '22K',
        'gross_weight': '10.500',
        'making_charges': '500',
        'status': 'AVAILABLE'
    }
    request = factory.post('/api/inventory/products/', data, format='json')
    try:
        response = view(request)
        print(f"Status: {response.status_code}")
        print(f"Data: {response.data}")
    except Exception as e:
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_add_product()
