from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Sum, Count
from .models import User, MetalRate, Product, Customer, Invoice, InvoiceItem
from .serializers import (
    UserSerializer, MetalRateSerializer, ProductSerializer, 
    CustomerSerializer, InvoiceSerializer, InvoiceItemSerializer
)

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer

class MetalRateViewSet(viewsets.ModelViewSet):
    queryset = MetalRate.objects.all()
    serializer_class = MetalRateSerializer

    def create(self, request, *args, **kwargs):
        print(f"DEBUG: MetalRate POST data: {request.data}")
        try:
            data = request.data.copy()
            if 'date' in data and data['date']:
                # Strip time part if present (e.g. 2023-10-27T10:00:00)
                data['date'] = data['date'].split('T')[0]
            
            serializer = self.get_serializer(data=data)
            serializer.is_valid(raise_exception=True)
            self.perform_create(serializer)
            return Response(serializer.data, status=201)
        except Exception as e:
            print(f"DEBUG: MetalRate POST error: {e}")
            import traceback
            traceback.print_exc()
            return Response({"error": str(e)}, status=500)

    @action(detail=False, methods=['get'], url_path='latest')
    def latest(self, request):
        try:
            gold = MetalRate.objects.filter(metal_type='GOLD').order_by('-date', '-updated_at').first()
            silver = MetalRate.objects.filter(metal_type='SILVER').order_by('-date', '-updated_at').first()
            
            data = {
                "GOLD": MetalRateSerializer(gold).data if gold else None,
                "SILVER": MetalRateSerializer(silver).data if silver else None
            }
            return Response(data)
        except Exception as e:
            print(f"DEBUG: MetalRate latest error: {e}")
            return Response({"error": str(e)}, status=500)

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

    def create(self, request, *args, **kwargs):
        print(f"DEBUG: Product POST data: {request.data}")
        try:
            return super().create(request, *args, **kwargs)
        except Exception as e:
            print(f"DEBUG: Product POST error: {e}")
            import traceback
            traceback.print_exc()
            return Response({"error": str(e)}, status=500)

class CustomerViewSet(viewsets.ModelViewSet):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer

class InvoiceViewSet(viewsets.ModelViewSet):
    queryset = Invoice.objects.all()
    serializer_class = InvoiceSerializer

    @action(detail=False, methods=['get'], url_path='dashboard-stats')
    def dashboard_stats(self, request):
        print("DEBUG: Entering dashboard_stats")
        try:
            today = timezone.now().date()
            today_invoices = Invoice.objects.filter(created_at__date=today)
            
            stats = {
                "today_sales": today_invoices.aggregate(Sum('final_amount'))['final_amount__sum'] or 0,
                "total_sales": Invoice.objects.aggregate(Sum('final_amount'))['final_amount__sum'] or 0,
                "todays_invoices_count": today_invoices.count(),
                "inventory_stats": {
                    "gold_items": Product.objects.filter(metal_type='GOLD', status='AVAILABLE').count(),
                    "silver_items": Product.objects.filter(metal_type='SILVER', status='AVAILABLE').count(),
                }
            }
            print(f"DEBUG: dashboard_stats success: {stats}")
            return Response(stats)
        except Exception as e:
            print(f"DEBUG: dashboard_stats error: {e}")
            import traceback
            traceback.print_exc()
            return Response({"error": str(e)}, status=500)

    @action(detail=False, methods=['post'], url_path='generate-bill')
    def generate_bill(self, request):
        try:
            customer_data = request.data.get('customer')
            items_data = request.data.get('items')
            totals_data = request.data.get('totals')

            # 1. Get or Create Customer
            mobile = customer_data.get('mobile')
            customer, _ = Customer.objects.get_or_create(
                mobile=mobile,
                defaults={
                    'name': customer_data.get('name'),
                    'address': customer_data.get('address')
                }
            )

            # 2. Create Invoice
            invoice = Invoice.objects.create(
                customer=customer,
                total_amount=totals_data.get('subtotal', 0),
                gst_amount=totals_data.get('gst', 0),
                final_amount=totals_data.get('grandTotal', 0),
                staff=request.user if request.user.is_authenticated else None
            )

            # 3. Create Items
            for item in items_data:
                # Find product by name or SKU if provided (optional)
                product = None
                if 'sku' in item:
                    product = Product.objects.filter(sku=item['sku']).first()
                
                InvoiceItem.objects.create(
                    invoice=invoice,
                    product=product,
                    metal_rate=item.get('rate', 0),
                    weight=item.get('weight', 0),
                    making_charges=item.get('makingCharges', 0),
                    total=item.get('total', 0)
                )

            serializer = InvoiceSerializer(invoice)
            return Response(serializer.data, status=201)
        except Exception as e:
            print(f"DEBUG: generate_bill error: {e}")
            import traceback
            traceback.print_exc()
            return Response({"error": str(e)}, status=500)

class InvoiceItemViewSet(viewsets.ModelViewSet):
    queryset = InvoiceItem.objects.all()
    serializer_class = InvoiceItemSerializer
