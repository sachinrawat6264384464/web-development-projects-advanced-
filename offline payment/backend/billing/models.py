from django.db import models
from django.conf import settings
from inventory.models import Product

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
            # Simple auto-increment logic or uuid could go here. 
            # ideally, getting the last ID and +1.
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

