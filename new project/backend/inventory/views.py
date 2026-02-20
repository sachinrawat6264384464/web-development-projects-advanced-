from rest_framework import viewsets, status, views
from rest_framework.response import Response
from rest_framework.decorators import action
from django.db.models import Sum, F, ExpressionWrapper, DecimalField
from .models import Category, Product, Transaction, CompanyInfo
from .serializers import CategorySerializer, ProductSerializer, TransactionSerializer, CompanyInfoSerializer, UserSerializer
from django.contrib.auth.models import User
from django.utils import timezone
from datetime import timedelta

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

    @action(detail=False, methods=['get'])
    def get_low_stock_report(self, request):
        low_stock_products = Product.objects.filter(quantity__lte=F('min_stock_limit'))
        serializer = self.get_serializer(low_stock_products, many=True)
        return Response(serializer.data)

class TransactionViewSet(viewsets.ModelViewSet):
    queryset = Transaction.objects.all().order_by('-timestamp')
    serializer_class = TransactionSerializer

    def create(self, request, *args, **kwargs):
        product_id = request.data.get('product')
        t_type = request.data.get('transaction_type')
        qty = int(request.data.get('quantity'))
        
        product = Product.objects.get(id=product_id)
        
        if t_type == 'OUT' and product.quantity < qty:
            return Response({'error': 'Insufficient stock'}, status=status.HTTP_400_BAD_REQUEST)
        
        response = super().create(request, *args, **kwargs)
        
        if response.status_code == status.HTTP_201_CREATED:
            if t_type == 'IN':
                product.quantity += qty
            else:
                product.quantity -= qty
            product.save()
            
        return response

class DashboardStatsView(views.APIView):
    def get(self, request):
        total_products = Product.objects.count()
        total_stock = Product.objects.aggregate(Sum('quantity'))['quantity__sum'] or 0
        low_stock_count = Product.objects.filter(quantity__lte=F('min_stock_limit')).count()
        
        today = timezone.now().date()
        today_sales = Transaction.objects.filter(
            transaction_type='OUT', 
            timestamp__date=today
        ).aggregate(Sum('total_price'))['total_price__sum'] or 0
        
        first_day_of_month = today.replace(day=1)
        monthly_sales = Transaction.objects.filter(
            transaction_type='OUT',
            timestamp__date__gte=first_day_of_month
        ).aggregate(Sum('total_price'))['total_price__sum'] or 0

        return Response({
            'total_products': total_products,
            'total_stock': total_stock,
            'low_stock_count': low_stock_count,
            'today_sales': today_sales,
            'monthly_sales': monthly_sales
        })

class CompanyInfoView(views.APIView):
    def get(self, request):
        info = CompanyInfo.objects.first()
        if info:
            serializer = CompanyInfoSerializer(info)
            return Response(serializer.data)
        return Response({})

    def post(self, request):
        info = CompanyInfo.objects.first()
        if info:
            serializer = CompanyInfoSerializer(info, data=request.data, partial=True)
        else:
            serializer = CompanyInfoSerializer(data=request.data)
        
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ChangePasswordView(views.APIView):
    def post(self, request):
        user = request.user
        old_password = request.data.get('old_password')
        new_password = request.data.get('new_password')
        
        if not user.check_password(old_password):
            return Response({'error': 'Old password incorrect'}, status=status.HTTP_400_BAD_REQUEST)
        
        user.set_password(new_password)
        user.save()
        return Response({'message': 'Password changed successfully'})
