from rest_framework import viewsets
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.decorators import action
from django.db.models import Sum
from django.utils import timezone
from .models import Customer, Invoice
from .serializers import CustomerSerializer, InvoiceSerializer
from inventory.models import Product

class CustomerViewSet(viewsets.ModelViewSet):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer

class InvoiceViewSet(viewsets.ModelViewSet):
    queryset = Invoice.objects.all()
    serializer_class = InvoiceSerializer

class DashboardStatsView(APIView):
    def get(self, request):
        today = timezone.now().date()
        
        today_sales = Invoice.objects.filter(created_at__date=today).aggregate(Sum('final_amount'))['final_amount__sum'] or 0
        total_sales = Invoice.objects.aggregate(Sum('final_amount'))['final_amount__sum'] or 0
        
        todays_invoices = Invoice.objects.filter(created_at__date=today).count()
        
        # Low stock alert (e.g. Sold out or low quantity if we tracked qty, but here we track individual items status)
        # Actually our Product model is individual items. So 'available' count per category might be useful.
        
        total_gold_items = Product.objects.filter(metal_type='GOLD', status='AVAILABLE').count()
        total_silver_items = Product.objects.filter(metal_type='SILVER', status='AVAILABLE').count()
        
        return Response({
            'today_sales': today_sales,
            'total_sales': total_sales,
            'todays_invoices_count': todays_invoices,
            'inventory_stats': {
                'gold_items': total_gold_items,
                'silver_items': total_silver_items
            }
        })

