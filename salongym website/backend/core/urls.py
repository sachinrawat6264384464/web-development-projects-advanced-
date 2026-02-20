from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RegisterView, LoginView, UserViewSet, PlanViewSet, MembershipViewSet, AppointmentViewSet, PaymentViewSet, DashboardSummaryView, HealthCheckView, AnalyticsView

router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'plans', PlanViewSet)
router.register(r'memberships', MembershipViewSet)
router.register(r'appointments', AppointmentViewSet)
router.register(r'payments', PaymentViewSet)

urlpatterns = [
    path('auth/register', RegisterView.as_view()),
    path('auth/login', LoginView.as_view()),
    path('health', HealthCheckView.as_view()),
    path('reports/dashboard-summary/', DashboardSummaryView.as_view()),
    path('reports/analytics/', AnalyticsView.as_view()),
    path('', include(router.urls)),
]
