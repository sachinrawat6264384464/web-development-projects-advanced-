import os
import django
import sys

# Set up Django environment
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from inventory.models import Product, MetalRate, Customer, Invoice, InvoiceItem

def seed_data():
    print("Seeding dummy data...")

    # 1. Seed Metal Rates
    rates = [
        {'metal_type': 'GOLD', 'purity': '24K', 'rate_per_gram': 7500.00},
        {'metal_type': 'GOLD', 'purity': '22K', 'rate_per_gram': 6900.00},
        {'metal_type': 'SILVER', 'purity': '999', 'rate_per_gram': 95.00},
    ]
    for r in rates:
        MetalRate.objects.get_or_create(
            metal_type=r['metal_type'], 
            purity=r['purity'], 
            defaults={'rate_per_gram': r['rate_per_gram']}
        )
    print("- Metal rates seeded.")

    # 2. Seed Customers
    customers = [
        {'name': 'Rahul Sharma', 'mobile': '9876543210', 'address': 'Mumbai, India'},
        {'name': 'Priya Patel', 'mobile': '8765432109', 'address': 'Ahmedabad, India'},
    ]
    for c in customers:
        Customer.objects.get_or_create(mobile=c['mobile'], defaults={'name': c['name'], 'address': c['address']})
    print("- Customers seeded.")

    # 3. Seed Products
    products = [
        {
            'sku': 'G-R-001', 'name': 'Classic Gold Ring', 'category': 'RING', 
            'purity': '22K', 'gross_weight': 5.500, 'making_charges': 500, 'status': 'AVAILABLE'
        },
        {
            'sku': 'G-C-001', 'name': 'Elegant Gold Chain', 'category': 'CHAIN', 
            'purity': '22K', 'gross_weight': 12.000, 'making_charges': 1200, 'status': 'AVAILABLE'
        },
        {
            'sku': 'S-B-001', 'name': 'Silver Bracelet', 'category': 'BRACELET', 
            'metal_type': 'SILVER', 'purity': '925', 'gross_weight': 15.000, 'making_charges': 300, 'status': 'AVAILABLE'
        },
    ]
    for p in products:
        Product.objects.get_or_create(sku=p['sku'], defaults=p)
    print("- Products seeded.")

    # 4. Seed Invoices
    print("- Seeding invoices...")
    customer = Customer.objects.first()
    product = Product.objects.first()
    
    if customer and product:
        invoice, created = Invoice.objects.get_or_create(
            invoice_number='INV-000001',
            defaults={
                'customer': customer,
                'total_amount': 40000.00,
                'gst_amount': 1200.00,
                'final_amount': 41200.00
            }
        )
        if created:
            InvoiceItem.objects.create(
                invoice=invoice,
                product=product,
                metal_rate=7000.00,
                weight=5.5,
                making_charges=1500.00,
                total=40000.00
            )
        print("- Invoices seeded.")
    else:
        print("- Skipping invoices (missing customer/product).")

    print("Success: Dummy data seeded!")

if __name__ == "__main__":
    seed_data()
