from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils import timezone
from django.conf import settings

class User(AbstractUser):
    class Roles(models.TextChoices):
        OWNER = 'OWNER', 'Owner'
        STAFF = 'STAFF', 'Staff'

    role = models.CharField(
        max_length=10, 
        choices=Roles.choices, 
        default=Roles.STAFF
    )

    def __str__(self):
        return f"{self.username} ({self.role})"


class MetalRate(models.Model):
    METAL_CHOICES = [('GOLD', 'Gold'), ('SILVER', 'Silver')]
    # Purity choices should be consistent with Product
    PURITY_CHOICES = [
        ('24K', '24K'), ('22K', '22K'), ('18K', '18K'), 
        ('999', 'Silver 999'), ('925', 'Silver 925')
    ]

    metal_type = models.CharField(max_length=10, choices=METAL_CHOICES)
    purity = models.CharField(max_length=10, choices=PURITY_CHOICES)
    rate_per_gram = models.DecimalField(max_digits=12, decimal_places=2)
    date = models.DateField(default=timezone.localdate)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-date', '-updated_at']

    def __str__(self):
        return f"{self.date} - {self.metal_type} {self.purity} : {self.rate_per_gram}"


class Product(models.Model):
    STATUS_CHOICES = [('AVAILABLE', 'Available'), ('SOLD', 'Sold')]
    CATEGORY_CHOICES = [
        ('RING', 'Ring'), ('CHAIN', 'Chain'), 
        ('NECKLACE', 'Necklace'), ('BANGLES', 'Bangles'), 
        ('EARRINGS', 'Earrings'), ('BRACELET', 'Bracelet'),
        ('OTHER', 'Other')
    ]
    METAL_CHOICES = [('GOLD', 'Gold'), ('SILVER', 'Silver')]
    PURITY_CHOICES = [
        ('24K', '24K'), ('22K', '22K'), ('18K', '18K'), 
        ('14K', '14K'), ('999', 'Silver 999'), ('925', 'Silver 925')
    ]

    sku = models.CharField(max_length=50, unique=True, verbose_name="SKU/ID")
    name = models.CharField(max_length=200, verbose_name="Product Name")
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='RING')
    metal_type = models.CharField(max_length=10, choices=METAL_CHOICES, default='GOLD')
    purity = models.CharField(max_length=20, choices=PURITY_CHOICES, default='22K')
    
    # Weight details
    gross_weight = models.DecimalField(max_digits=10, decimal_places=3, verbose_name="Gross Weight (g)")
    net_weight = models.DecimalField(max_digits=10, decimal_places=3, default=0, verbose_name="Net Weight (g)", blank=True, null=True)
    stone_weight = models.DecimalField(max_digits=10, decimal_places=3, default=0, verbose_name="Stone Weight (g)", blank=True, null=True)
    
    # Charges
    making_charges = models.DecimalField(max_digits=10, decimal_places=2, default=0, help_text="Total or per gram charges", blank=True, null=True)
    stone_charges = models.DecimalField(max_digits=10, decimal_places=2, default=0, blank=True, null=True)
    other_charges = models.DecimalField(max_digits=10, decimal_places=2, default=0, blank=True, null=True)
    
    # Identification
    huid = models.CharField(max_length=20, blank=True, null=True, verbose_name="HUID Number")
    description = models.TextField(blank=True, null=True)
    
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='AVAILABLE')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.sku} - {self.name}"


class Customer(models.Model):
    name = models.CharField(max_length=100)
    mobile = models.CharField(max_length=15, unique=True)
    address = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.mobile})"


class Invoice(models.Model):
    invoice_number = models.CharField(max_length=20, unique=True, blank=True)
    customer = models.ForeignKey(Customer, on_delete=models.SET_NULL, null=True, related_name='invoices')
    staff = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    total_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    gst_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    discount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    final_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)

    pdf_file = models.FileField(upload_to='invoices/', null=True, blank=True)

    def save(self, *args, **kwargs):
        if not self.invoice_number:
            last_invoice = Invoice.objects.order_by('-id').first()
            new_id = (last_invoice.id + 1) if last_invoice else 1
            self.invoice_number = f"INV-{new_id:06d}"
        super().save(*args, **kwargs)

    def __str__(self):
        return self.invoice_number


class InvoiceItem(models.Model):
    invoice = models.ForeignKey(Invoice, related_name='items', on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True)
    
    # Snapshot values at time of sale
    metal_rate = models.DecimalField(max_digits=10, decimal_places=2, help_text="Rate per gram applied")
    weight = models.DecimalField(max_digits=10, decimal_places=3)
    making_charges = models.DecimalField(max_digits=10, decimal_places=2)
    stone_charges = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    
    total = models.DecimalField(max_digits=12, decimal_places=2)

    def __str__(self):
        return f"{self.invoice.invoice_number} - {self.product.name if self.product else 'Deleted'}"
