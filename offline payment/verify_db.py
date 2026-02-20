import sqlite3
import os

db_path = 'backend/db.sqlite3'
if not os.path.exists(db_path):
    print(f"Database file not found at {db_path}")
    exit(1)

conn = sqlite3.connect(db_path)
cursor = conn.cursor()
cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
tables = cursor.fetchall()
conn.close()

print("Tables found:")
for t in tables:
    print(t[0])

if "inventory_product" in [t[0] for t in tables]:
    print("\nSUCCESS: inventory_product table exists.")
else:
    print("\nFAILURE: inventory_product table MISSING.")
