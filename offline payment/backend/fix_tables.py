import sqlite3

def fix_db():
    conn = sqlite3.connect('db.sqlite3')
    c = conn.cursor()
    
    print("Creating tables manually...")
    
    # 1. User Table (Minimal)
    c.execute('''
    CREATE TABLE IF NOT EXISTS inventory_user (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        password VARCHAR(128),
        last_login DATETIME,
        is_superuser BOOLEAN,
        username VARCHAR(150) UNIQUE,
        first_name VARCHAR(150),
        last_name VARCHAR(150),
        email VARCHAR(254),
        is_staff BOOLEAN,
        is_active BOOLEAN,
        date_joined DATETIME,
        role VARCHAR(10)
    )
    ''')
    
    # 2. MetalRate
    c.execute('''
    CREATE TABLE IF NOT EXISTS inventory_metalrate (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        metal_type VARCHAR(10),
        purity VARCHAR(10),
        rate_per_gram DECIMAL(10,2),
        date DATE,
        updated_at DATETIME
    )
    ''')
    
    # 3. Product
    c.execute('''
    CREATE TABLE IF NOT EXISTS inventory_product (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        sku VARCHAR(50) UNIQUE,
        name VARCHAR(200),
        category VARCHAR(20),
        metal_type VARCHAR(10),
        purity VARCHAR(20),
        gross_weight DECIMAL(10,3),
        net_weight DECIMAL(10,3),
        stone_weight DECIMAL(10,3),
        making_charges DECIMAL(10,2),
        stone_charges DECIMAL(10,2),
        other_charges DECIMAL(10,2),
        huid VARCHAR(20),
        description TEXT,
        status VARCHAR(20),
        created_at DATETIME,
        updated_at DATETIME
    )
    ''')
    
    # 4. Customer
    c.execute('''
    CREATE TABLE IF NOT EXISTS inventory_customer (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name VARCHAR(100),
        mobile VARCHAR(15) UNIQUE,
        address TEXT,
        created_at DATETIME
    )
    ''')
    
    # 5. Invoice
    c.execute('''
    CREATE TABLE IF NOT EXISTS inventory_invoice (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        invoice_number VARCHAR(20) UNIQUE,
        customer_id INTEGER,
        staff_id INTEGER,
        created_at DATETIME,
        total_amount DECIMAL(12,2),
        gst_amount DECIMAL(10,2),
        discount DECIMAL(10,2),
        final_amount DECIMAL(12,2),
        pdf_file VARCHAR(100),
        FOREIGN KEY(customer_id) REFERENCES inventory_customer(id),
        FOREIGN KEY(staff_id) REFERENCES inventory_user(id)
    )
    ''')
    
    # 6. InvoiceItem
    c.execute('''
    CREATE TABLE IF NOT EXISTS inventory_invoiceitem (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        invoice_id INTEGER,
        product_id INTEGER,
        metal_rate DECIMAL(10,2),
        weight DECIMAL(10,3),
        making_charges DECIMAL(10,2),
        stone_charges DECIMAL(10,2),
        total DECIMAL(12,2),
        FOREIGN KEY(invoice_id) REFERENCES inventory_invoice(id),
        FOREIGN KEY(product_id) REFERENCES inventory_product(id)
    )
    ''')
    
    conn.commit()
    conn.close()
    print("Tables created successfully!")

if __name__ == "__main__":
    fix_db()
