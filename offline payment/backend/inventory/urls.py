from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    UserViewSet, MetalRateViewSet, ProductViewSet, 
    CustomerViewSet, InvoiceViewSet, InvoiceItemViewSet
)

# Standard Router for all inventory-related resources
router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'rates', MetalRateViewSet, basename='rates')
router.register(r'products', ProductViewSet, basename='products')
router.register(r'customers', CustomerViewSet, basename='customers')
router.register(r'invoices', InvoiceViewSet, basename='invoices')
router.register(r'billing', InvoiceViewSet, basename='billing')
router.register(r'invoice-items', InvoiceItemViewSet, basename='invoice-items')

urlpatterns = [
    # Support both prefixed and direct paths to be safe
    path('inventory/', include(router.urls)),
    path('billing/', include(router.urls)),
    
    # Explicit paths for frontend specific calls that might not fit default router patterns exactly
    path('billing/dashboard-stats/', InvoiceViewSet.as_view({'get': 'dashboard_stats'})),
    path('billing/invoices/generate-bill/', InvoiceViewSet.as_view({'post': 'generate_bill'})),
    
    # Fallback to direct router urls
    path('', include(router.urls)),
]
