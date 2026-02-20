from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLE_CHOICES = (
        ('admin', 'Admin'),
        ('staff', 'Staff'),
        ('customer', 'Customer'),
    )
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='customer')
    phone = models.CharField(max_length=15, blank=True, null=True)
    address = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.username

class Plan(models.Model):
    name = models.CharField(max_length=100)
    duration = models.CharField(max_length=50) # e.g. Monthly, Quarterly
    price = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField()

    def __str__(self):
        return self.name

class Membership(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    plan = models.ForeignKey(Plan, on_delete=models.CASCADE)
    start_date = models.DateField(auto_now_add=True)
    expiry_date = models.DateField()
    status = models.CharField(max_length=20, default='active')
    payment_mode = models.CharField(max_length=50, blank=True, null=True) # Cash or QR
    payment_screenshot = models.ImageField(upload_to='payments/', blank=True, null=True)

    def __str__(self):
        return f"{self.user.username} - {self.plan.name}"

class Appointment(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    )
    customer = models.ForeignKey(User, related_name='appointments', on_delete=models.CASCADE, null=True, blank=True)
    guest_name = models.CharField(max_length=100, blank=True, null=True)
    guest_phone = models.CharField(max_length=20, blank=True, null=True)
    staff = models.ForeignKey(User, related_name='assigned_appointments', on_delete=models.CASCADE, null=True, blank=True)
    service_name = models.CharField(max_length=100)
    appointment_date = models.DateField()
    time_slot = models.CharField(max_length=50)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')

    def __str__(self):
        name = self.guest_name if self.guest_name else (self.customer.username if self.customer else "Unknown")
        return f"{name} - {self.service_name} at {self.time_slot}"

class Payment(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    payment_date = models.DateTimeField(auto_now_add=True)
    payment_mode = models.CharField(max_length=50)
    invoice_number = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.invoice_number
