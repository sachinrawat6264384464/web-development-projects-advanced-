import sqlite3
import os

db_path = os.path.join(os.getcwd(), 'backend', 'db.sqlite3')
if not os.path.exists(db_path):
    print(f"ERROR: Database file not found at {db_path}")
    sys.exit(1)

conn = sqlite3.connect(db_path)
cursor = conn.cursor()
cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
tables = [t[0] for t in cursor.fetchall()]
conn.close()

print("--- DATABASE TABLES ---")
for t in sorted(tables):
    print(f"- {t}")

if 'inventory_product' in tables:
    print("\n[SUCCESS] inventory_product exists.")
else:
    print("\n[FAILURE] inventory_product is MISSING.")
