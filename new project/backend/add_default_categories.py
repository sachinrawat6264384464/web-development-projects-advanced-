import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'stock_manager.settings')
django.setup()

from inventory.models import Category

# Default categories to add
categories = [
    {'name': 'Electronics', 'description': 'Electronic items and gadgets'},
    {'name': 'Clothing', 'description': 'Apparel and fashion items'},
    {'name': 'Food & Beverages', 'description': 'Food products and drinks'},
    {'name': 'Furniture', 'description': 'Home and office furniture'},
    {'name': 'Books', 'description': 'Books and publications'},
    {'name': 'Toys', 'description': 'Toys and games'},
    {'name': 'Sports', 'description': 'Sports equipment and accessories'},
    {'name': 'Beauty & Health', 'description': 'Beauty and health products'},
    {'name': 'Automotive', 'description': 'Auto parts and accessories'},
    {'name': 'Office Supplies', 'description': 'Office and stationery items'},
]

created_count = 0
for cat_data in categories:
    category, created = Category.objects.get_or_create(
        name=cat_data['name'],
        defaults={'description': cat_data['description']}
    )
    if created:
        created_count += 1
        print(f'✓ Created: {category.name}')
    else:
        print(f'  Already exists: {category.name}')

print(f'\n✅ Done! {created_count} new categories added.')
print(f'Total categories in database: {Category.objects.count()}')
