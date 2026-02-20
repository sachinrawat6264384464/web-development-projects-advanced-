from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.db.models import Q
from .models import SchoolUser
from .serializers import UserSerializer, RegisterSerializer

class UserViewSet(viewsets.ModelViewSet):
    queryset = SchoolUser.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_anonymous:
            return SchoolUser.objects.none()
        if user.role == 'ADMIN':
            return SchoolUser.objects.all()
        elif user.role == 'TEACHER':
            return SchoolUser.objects.all() 
        elif user.role == 'STUDENT':
            return SchoolUser.objects.filter(id=user.id)
        elif user.role == 'PARENT':
            return SchoolUser.objects.filter(models.Q(id=user.id) | models.Q(parent=user))
        return SchoolUser.objects.none()

    @action(detail=False, methods=['get'])
    def me(self, request):
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)

    @action(detail=True, methods=['post'])
    def update_attendance(self, request, pk=None):
        user = self.get_object()
        date = request.data.get('date')
        status_val = request.data.get('status') # Present/Absent
        
        if not date or not status_val:
            return Response({'error': 'Missing date or status'}, status=status_val.HTTP_400_BAD_REQUEST)
        
        attendance = user.attendance_data
        attendance[date] = status_val
        user.attendance_data = attendance
        user.save()
        return Response({'status': 'attendance updated'})

    @action(detail=True, methods=['post'])
    def upload_document(self, request, pk=None):
        user = self.get_object()
        doc_name = request.data.get('name')
        doc_url = request.data.get('url') # Link or base64 placeholder
        
        if not doc_name or not doc_url:
            return Response({'error': 'Missing name or url'}, status=status.HTTP_400_BAD_REQUEST)
            
        docs = user.documents
        docs.append({'name': doc_name, 'url': doc_url})
        user.documents = docs
        user.save()
        return Response({'status': 'document uploaded'})

class RegisterViewSet(viewsets.ViewSet):
    permission_classes = [permissions.AllowAny]

    def create(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
