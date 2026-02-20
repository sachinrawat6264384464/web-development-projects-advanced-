from django.urls import path
from .views import StartSimulationView, PredictView, ModelMetricsView

urlpatterns = [
    path('train/', StartSimulationView.as_view(), name='start-train'),
    path('predict/', PredictView.as_view(), name='predict'),
    path('metrics/', ModelMetricsView.as_view(), name='get-metrics'),
]
