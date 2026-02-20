from rest_framework import serializers
from .models import SchoolUser

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = SchoolUser
        fields = (
            'id', 'username', 'email', 'role', 'phone', 
            'class_name', 'section', 'parent', 'attendance_data', 
            'documents', 'fees', 'performance', 'is_active'
        )
        read_only_fields = ('id',)

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = SchoolUser
        fields = ('username', 'password', 'email', 'role', 'phone', 'class_name', 'section', 'parent')

    def create(self, validated_data):
        user = SchoolUser.objects.create_user(
            username=validated_data['username'],
            password=validated_data['password'],
            email=validated_data.get('email', ''),
            role=validated_data.get('role', 'STUDENT'),
            phone=validated_data.get('phone', ''),
            class_name=validated_data.get('class_name', ''),
            section=validated_data.get('section', ''),
            parent=validated_data.get('parent', None),
        )
        return user
