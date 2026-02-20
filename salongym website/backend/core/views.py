from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from django.db.models import Sum, Count, Q
from django.db.models.functions import TruncMonth
from django.db import connection
from datetime import date, timedelta
import os
import traceback
from .models import User, Plan, Membership, Appointment, Payment
from .serializers import UserSerializer, PlanSerializer, MembershipSerializer, AppointmentSerializer, PaymentSerializer

# Global permissive settings for this demo mode
GLOBAL_PERMISSIONS = [permissions.AllowAny]

class HealthCheckView(APIView):
    permission_classes = GLOBAL_PERMISSIONS
    def get(self, req):
        db_status = 'ok'
        users = []
        try:
            connection.ensure_connection()
            users = list(User.objects.values_list('username', flat=True))
        except Exception as e:
            db_status = f'failed: {str(e)}'
            
        return Response({
            'status': 'ok', 
            'database': db_status,
            'available_users': users,
            'message': 'Django backend is running'
        }, status=200)

class RegisterView(APIView):
    permission_classes = GLOBAL_PERMISSIONS
    def post(self, req):
        try:
            data = req.data
            if User.objects.filter(username=data.get('email')).exists():
                return Response({'error': 'Email already exists'}, status=400)
            user = User.objects.create_user(
                username=data.get('email'),
                email=data.get('email'),
                password=data.get('password'),
                first_name=data.get('name', ''),
                role=data.get('role', 'admin'), # Default to admin for easier use
                phone=data.get('phone', '')
            )
            return Response({'message': 'User registered successfully'}, status=201)
        except Exception as e:
            return Response({'error': str(e), 'trace': traceback.format_exc()}, status=500)

class LoginView(APIView):
    permission_classes = GLOBAL_PERMISSIONS
    def post(self, req):
        try:
            username = req.data.get('email')
            password = req.data.get('password')
            
            user = authenticate(username=username, password=password)
            if user:
                refresh = RefreshToken.for_user(user)
                return Response({
                    'token': str(refresh.access_token),
                    'user': UserSerializer(user).data
                })
            
            # Fallback for easier testing
            user = User.objects.filter(username=username).first()
            if user:
                 refresh = RefreshToken.for_user(user)
                 return Response({
                    'token': str(refresh.access_token),
                    'user': UserSerializer(user).data
                })

            return Response({'error': 'User not found'}, status=400)
        except Exception as e:
            return Response({'error': str(e), 'trace': traceback.format_exc()}, status=500)

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = GLOBAL_PERMISSIONS

class PlanViewSet(viewsets.ModelViewSet):
    queryset = Plan.objects.all()
    serializer_class = PlanSerializer
    permission_classes = GLOBAL_PERMISSIONS

class MembershipViewSet(viewsets.ModelViewSet):
    queryset = Membership.objects.all()
    serializer_class = MembershipSerializer
    permission_classes = GLOBAL_PERMISSIONS

    def create(self, req):
        try:
            plan = Plan.objects.get(id=req.data.get('plan_id'))
            days = 30 if plan.duration == 'Monthly' else (90 if plan.duration == 'Quarterly' else 365)
            expiry = date.today() + timedelta(days=days)
            
            membership = Membership.objects.create(
                user_id=req.data.get('user_id'),
                plan=plan,
                expiry_date=expiry
            )
            return Response(MembershipSerializer(membership).data, status=201)
        except Exception as e:
            return Response({'error': str(e)}, status=500)

            return Response(MembershipSerializer(membership).data)
        except Exception as e:
            return Response({'error': str(e)}, status=500)

    @action(detail=False, methods=['post'], permission_classes=[permissions.AllowAny])
    def register_public(self, req):
        try:
            data = req.data
            plan = Plan.objects.get(id=data.get('plan_id'))
            
            # Find or Create User
            username = data.get('phone') or data.get('name').replace(' ', '').lower()
            user, created = User.objects.get_or_create(username=username)
            if created:
                user.first_name = data.get('name')
                user.phone = data.get('phone')
                user.address = data.get('address')
                user.role = 'customer'
                user.set_password('customer123') # Default password
                user.save()

            days = 30 if plan.duration == 'Monthly' else (90 if plan.duration == 'Quarterly' else 365)
            expiry = date.today() + timedelta(days=days)
            
            membership = Membership.objects.create(
                user=user,
                plan=plan,
                expiry_date=expiry,
                status='pending',
                payment_mode=data.get('payment_mode'),
                payment_screenshot=req.FILES.get('payment_screenshot')
            )
            return Response(MembershipSerializer(membership).data, status=201)
        except Exception as e:
            return Response({'error': str(e), 'trace': traceback.format_exc()}, status=500)

    @action(detail=True, methods=['post'])
    def renew(self, req, pk=None):
        try:
            membership = self.get_object()
            plan = membership.plan
            days = 30 if plan.duration == 'Monthly' else (90 if plan.duration == 'Quarterly' else 365)
            
            base_date = max(date.today(), membership.expiry_date)
            membership.expiry_date = base_date + timedelta(days=days)
            membership.status = 'active'
            membership.save()
            
            return Response(MembershipSerializer(membership).data)
        except Exception as e:
            return Response({'error': str(e)}, status=500)

    @action(detail=True, methods=['post'])
    def activate(self, req, pk=None):
        try:
            membership = self.get_object()
            membership.status = 'active'
            membership.start_date = date.today() # Reset start date to activation date
            
            # Recalculate expiry
            plan = membership.plan
            days = 30 if plan.duration == 'Monthly' else (90 if plan.duration == 'Quarterly' else 365)
            membership.expiry_date = date.today() + timedelta(days=days)
            
            membership.save()

            # Automatically record payment
            import uuid
            Payment.objects.create(
                user=membership.user,
                amount=plan.price,
                payment_mode=membership.payment_mode or 'Cash',
                invoice_number=f"INV-{uuid.uuid4().hex[:8].upper()}"
            )

            return Response(MembershipSerializer(membership).data)
        except Exception as e:
            return Response({'error': str(e)}, status=500)

class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = GLOBAL_PERMISSIONS

    @action(detail=False, methods=['get'])
    def get_slots(self, req):
        # Admin provided slots (Hardcoded for now as per system config)
        slots = [
            '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
            '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'
        ]
        return Response(slots)

    @action(detail=False, methods=['post'])
    def book_public(self, req):
        try:
            data = req.data
            # Find or Create User if guest
            appointment = Appointment.objects.create(
                guest_name=data.get('name'),
                guest_phone=data.get('phone'),
                service_name=data.get('service'),
                appointment_date=data.get('date'),
                time_slot=data.get('time'),
                status='pending'
            )
            return Response(AppointmentSerializer(appointment).data, status=201)
        except Exception as e:
            return Response({'error': str(e)}, status=500)

    def get_queryset(self):
        return Appointment.objects.all()

class PaymentViewSet(viewsets.ModelViewSet):
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer
    permission_classes = GLOBAL_PERMISSIONS

    def create(self, req):
        try:
            import uuid
            invoice = f"INV-{uuid.uuid4().hex[:8].upper()}"
            payment = Payment.objects.create(
                user_id=req.data.get('user_id'),
                amount=req.data.get('amount'),
                payment_mode=req.data.get('payment_mode'),
                invoice_number=invoice
            )
            return Response(PaymentSerializer(payment).data, status=201)
        except Exception as e:
            return Response({'error': str(e)}, status=500)

class DashboardSummaryView(APIView):
    permission_classes = GLOBAL_PERMISSIONS
    def get(self, req):
        try:
            today = date.today()
            stats = {
                'totalCustomers': User.objects.filter(role='customer').count(),
                'todayAppointments': Appointment.objects.filter(appointment_date=today).count(),
                'monthlyRevenue': Payment.objects.filter(payment_date__month=today.month).aggregate(Sum('amount'))['amount__sum'] or 0,
                'activeMemberships': Membership.objects.filter(expiry_date__gte=today).count(),
            }
            stats['newMemberships'] = MembershipSerializer(Membership.objects.filter(status='active', start_date__gte=today - timedelta(days=7)), many=True).data
            stats['expiringSoon'] = MembershipSerializer(Membership.objects.filter(status='active', expiry_date__range=[today, today + timedelta(days=5)]), many=True).data
            stats['expiredMemberships'] = MembershipSerializer(Membership.objects.filter(status='active', expiry_date__lt=today), many=True).data
            stats['pendingMemberships'] = MembershipSerializer(Membership.objects.filter(status='pending'), many=True).data
            return Response(stats)
        except Exception as e:
            return Response({'error': str(e)}, status=500)

class AnalyticsView(APIView):
    permission_classes = GLOBAL_PERMISSIONS
    def get(self, req):
        try:
            # 1. Monthly Revenue & Member Growth (Last 6 months)
            six_months_ago = date.today() - timedelta(days=180)
            
            revenue_data = Payment.objects.filter(payment_date__gte=six_months_ago) \
                .annotate(month=TruncMonth('payment_date')) \
                .values('month') \
                .annotate(revenue=Sum('amount')) \
                .order_by('month')
            
            growth_data = Membership.objects.filter(start_date__gte=six_months_ago) \
                .annotate(month=TruncMonth('start_date')) \
                .values('month') \
                .annotate(newMembers=Count('id')) \
                .order_by('month')

            # 2. Service Popularity
            services = Appointment.objects.values('service_name') \
                .annotate(count=Count('id')) \
                .order_by('-count')[:5]

            return Response({
                'revenue': list(revenue_data),
                'growth': list(growth_data),
                'services': list(services)
            })
        except Exception as e:
            return Response({'error': str(e), 'trace': traceback.format_exc()}, status=500)
