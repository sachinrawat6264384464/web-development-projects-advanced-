# Categories Setup Guide

## ✅ Default Categories Added

Maine aapke liye ye categories add kar di hain:

1. **Electronics** - Electronic items and gadgets
2. **Clothing** - Apparel and fashion items
3. **Food & Beverages** - Food products and drinks
4. **Furniture** - Home and office furniture
5. **Books** - Books and publications
6. **Toys** - Toys and games
7. **Sports** - Sports equipment and accessories
8. **Beauty & Health** - Beauty and health products
9. **Automotive** - Auto parts and accessories
10. **Office Supplies** - Office and stationery items

## 🚀 How to Add Categories

### Method 1: Run the Script (Easiest)
```bash
# Double-click this file:
add_categories.bat
```

### Method 2: Manual Command
```bash
cd backend
python add_default_categories.py
```

### Method 3: Django Shell
```bash
cd backend
python manage.py shell
```
Then run:
```python
from inventory.models import Category
Category.objects.create(name='Your Category', description='Description here')
```

## 📱 Using Categories

Ab jab aap Product add karoge, dropdown mein ye sab categories dikhenge!

### Steps:
1. Backend server start karo: `cd backend && python manage.py runserver`
2. Frontend server start karo: `cd frontend && npm run dev`
3. Browser mein `/products` ya `/inventory` pe jao
4. "Add Product" button click karo
5. Category dropdown mein sab categories dikhenge!

## ➕ Add More Categories

Agar aur categories chahiye to:

1. `/categories` page pe jao
2. "Add Category" button click karo
3. Name aur description dalo
4. Save karo!

---

**Note:** Script run karne ke baad backend server restart karne ki zaroorat nahi hai. Categories turant available ho jayenge!
