from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CategoryViewSet, ProductViewSet, TransactionViewSet, DashboardStatsView, CompanyInfoView, ChangePasswordView

router = DefaultRouter()
router.register(r'categories', CategoryViewSet)
router.register(r'products', ProductViewSet)
router.register(r'transactions', TransactionViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('dashboard/', DashboardStatsView.as_view(), name='dashboard-stats'),
    path('company-info/', CompanyInfoView.as_view(), name='company-info'),
    path('change-password/', ChangePasswordView.as_view(), name='change-password'),
]
