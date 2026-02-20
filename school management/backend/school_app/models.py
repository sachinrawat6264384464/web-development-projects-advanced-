from django.db import models
from django.contrib.auth.models import AbstractUser

class SchoolUser(AbstractUser):
    ROLES = (
        ('ADMIN', 'Admin'),
        ('TEACHER', 'Teacher'),
        ('STUDENT', 'Student'),
        ('PARENT', 'Parent'),
    )
    
    role = models.CharField(max_length=10, choices=ROLES, default='STUDENT')
    phone = models.CharField(max_length=15, blank=True, null=True)
    class_name = models.CharField(max_length=50, blank=True, null=True)
    section = models.CharField(max_length=10, blank=True, null=True)
    
    # Parent-Student Relationship
    parent = models.ForeignKey(
        'self', 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True, 
        related_name='children'
    )
    
    # JSON Data for flexibility as requested
    attendance_data = models.JSONField(default=dict, blank=True)
    documents = models.JSONField(default=list, blank=True)
    fees = models.JSONField(default=dict, blank=True)
    performance = models.JSONField(default=dict, blank=True)
    
    # Track metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.username} ({self.role})"
