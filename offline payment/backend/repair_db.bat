@echo off
echo ==========================================
echo       OFFLINE PAYMENT DATABASE REPAIR
echo ==========================================
echo 1. Stopping Python processes...
taskkill /F /IM python.exe 2>nul
echo 2. Deleting old database...
del db.sqlite3 2>nul
echo 3. Creating NEW database and tables...

echo CREATE TABLE inventory_user (id INTEGER PRIMARY KEY AUTOINCREMENT, username VARCHAR(150) UNIQUE, role VARCHAR(10)); > schema.sql
echo CREATE TABLE inventory_metalrate (id INTEGER PRIMARY KEY AUTOINCREMENT, metal_type VARCHAR(10), purity VARCHAR(10), rate_per_gram DECIMAL(10,2), date DATE, updated_at DATETIME); >> schema.sql
echo CREATE TABLE inventory_product (id INTEGER PRIMARY KEY AUTOINCREMENT, sku VARCHAR(50) UNIQUE, name VARCHAR(200), category VARCHAR(20), metal_type VARCHAR(10), purity VARCHAR(20), gross_weight DECIMAL(10,3), status VARCHAR(20), created_at DATETIME); >> schema.sql
echo CREATE TABLE inventory_customer (id INTEGER PRIMARY KEY AUTOINCREMENT, name VARCHAR(100), mobile VARCHAR(15) UNIQUE, address TEXT, created_at DATETIME); >> schema.sql
echo CREATE TABLE inventory_invoice (id INTEGER PRIMARY KEY AUTOINCREMENT, invoice_number VARCHAR(20) UNIQUE, customer_id INTEGER, created_at DATETIME, total_amount DECIMAL(12,2), gst_amount DECIMAL(10,2), final_amount DECIMAL(12,2)); >> schema.sql
echo CREATE TABLE inventory_invoiceitem (id INTEGER PRIMARY KEY AUTOINCREMENT, invoice_id INTEGER, product_id INTEGER, metal_rate DECIMAL(10,2), weight DECIMAL(10,3), making_charges DECIMAL(10,2), total DECIMAL(12,2)); >> schema.sql

sqlite3 db.sqlite3 < schema.sql
del schema.sql

echo ==========================================
echo REPAIR SUCCESSFUL!
echo Please restart your Django server: 
echo python manage.py runserver 8003
echo ==========================================
pause
