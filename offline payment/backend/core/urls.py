from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import MetalRateViewSet, ProductViewSet, CustomerViewSet, InvoiceViewSet, DashboardStatsView

inventory_router = DefaultRouter()
inventory_router.register(r'rates', MetalRateViewSet, basename='metalrate')
inventory_router.register(r'products', ProductViewSet, basename='product')

billing_router = DefaultRouter()
billing_router.register(r'customers', CustomerViewSet, basename='customer')
billing_router.register(r'invoices', InvoiceViewSet, basename='invoice')

urlpatterns = [
    path('inventory/', include(inventory_router.urls)),
    path('billing/', include(billing_router.urls)),
    path('billing/dashboard-stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
]
