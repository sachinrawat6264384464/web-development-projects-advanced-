import os
import django
import json
from django.test import RequestFactory
from rest_framework.test import APIRequestFactory

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from inventory.views import MetalRateViewSet, InvoiceViewSet

def test_rates():
    print("\nTesting Rates POST:")
    factory = APIRequestFactory()
    view = MetalRateViewSet.as_view({'post': 'create'})
    data = {'metal_type': 'GOLD', 'purity': '22K', 'rate_per_gram': '7000'}
    request = factory.post('/api/inventory/rates/', data, format='json')
    try:
        response = view(request)
        print(f"Status: {response.status_code}")
        print(f"Data: {response.data}")
    except Exception as e:
        import traceback
        traceback.print_exc()

def test_dashboard():
    print("\nTesting Dashboard Stats GET:")
    factory = APIRequestFactory()
    view = InvoiceViewSet.as_view({'get': 'dashboard_stats'})
    request = factory.get('/api/billing/dashboard-stats/')
    try:
        response = view(request)
        print(f"Status: {response.status_code}")
        print(f"Data: {response.data}")
    except Exception as e:
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_rates()
    test_dashboard()
