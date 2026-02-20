import sqlite3
import os

# Get database path
db_path = os.path.join(os.path.dirname(__file__), 'db.sqlite3')

# Connect to database
conn = sqlite3.connect(db_path)
cursor = conn.cursor()

# Categories to add
categories = [
    ('Electronics', 'Electronic items and gadgets'),
    ('Clothing', 'Apparel and fashion items'),
    ('Food & Beverages', 'Food products and drinks'),
    ('Furniture', 'Home and office furniture'),
    ('Books', 'Books and publications'),
    ('Toys', 'Toys and games'),
    ('Sports', 'Sports equipment and accessories'),
    ('Beauty & Health', 'Beauty and health products'),
    ('Automotive', 'Auto parts and accessories'),
    ('Office Supplies', 'Office and stationery items'),
]

print("Adding categories to database...")
print("=" * 50)

added = 0
for name, desc in categories:
    try:
        cursor.execute(
            "INSERT INTO inventory_category (name, description) VALUES (?, ?)",
            (name, desc)
        )
        added += 1
        print(f"✓ Added: {name}")
    except sqlite3.IntegrityError:
        print(f"  Already exists: {name}")

conn.commit()

# Show all categories
cursor.execute("SELECT id, name FROM inventory_category")
all_cats = cursor.fetchall()

print("=" * 50)
print(f"\n✅ Done! {added} new categories added.")
print(f"Total categories in database: {len(all_cats)}\n")

print("Categories list:")
for cat_id, cat_name in all_cats:
    print(f"  {cat_id}. {cat_name}")

conn.close()

print("\n" + "=" * 50)
print("Categories are ready to use!")
print("Refresh your browser and try adding a product.")
