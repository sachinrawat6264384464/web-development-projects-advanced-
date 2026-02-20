# 🎯 Stock Management System - Quick Start Guide

## ✅ Setup Complete!

Aapka Stock Management System ready hai! Yahan sab kuch hai jo aapko jaanna chahiye:

---

## 🚀 How to Run

### 1. Start Backend Server
```bash
cd backend
python manage.py runserver
```
Backend will run on: `http://localhost:8000`

### 2. Start Frontend Server
```bash
cd frontend
npm run dev
```
Frontend will run on: `http://localhost:5173`

### 3. Open in Browser
Browser mein `http://localhost:5173` kholo

---

## 📦 Add Categories (Important!)

Product add karne se pehle categories add karna zaroori hai!

### Option 1: Run Script (Recommended)
```bash
# Double-click this file:
add_categories.bat

# OR run manually:
cd backend
python add_default_categories.py
```

Ye automatically 10 categories add kar dega:
- Electronics
- Clothing
- Food & Beverages
- Furniture
- Books
- Toys
- Sports
- Beauty & Health
- Automotive
- Office Supplies

### Option 2: Add Manually via UI
1. Browser mein `/categories` page pe jao
2. "Add Category" button click karo
3. Name aur description enter karo
4. Save karo!

---

## 📱 Available Pages

| Page | URL | Description |
|------|-----|-------------|
| **Dashboard** | `/` | Overview with stats |
| **Products** | `/products` | Product management |
| **Inventory** | `/inventory` | Inventory management with search |
| **Categories** | `/categories` | Category management |
| **Transactions** | `/transactions` | Stock in/out transactions |
| **Settings** | `/settings` | App settings |

---

## ➕ How to Add a Product

1. **First**: Categories add kar lo (upar dekho)
2. `/products` ya `/inventory` page pe jao
3. "Add Product" button click karo
4. Form fill karo:
   - **Name**: Product ka naam
   - **Product Code**: Unique code (e.g., PROD001)
   - **Category**: Dropdown se select karo
   - **Purchase Price**: Kharidne ki price
   - **Selling Price**: Bechne ki price
   - **Initial Quantity**: Starting stock
   - **Min Stock Limit**: Low stock alert ke liye
5. "Save Product" click karo

---

## 🔑 Login Info

**No Login Required!** 🎉

App automatically logged in hai. Seedha use karo!

---

## 📊 Features

### ✅ Dashboard
- Total products count
- Total stock quantity
- Low stock alerts
- Today's sales
- Monthly sales

### ✅ Products Management
- Add/Edit/Delete products
- View all products in table
- Category-wise organization
- Price management

### ✅ Inventory Management
- Search products
- Low stock alerts
- Status badges
- Quick actions

### ✅ Categories
- Add/Edit/Delete categories
- Card-based view
- Description support

### ✅ Transactions
- Stock IN/OUT tracking
- Transaction history
- Price calculations

---

## 🛠️ Troubleshooting

### Categories dropdown empty?
```bash
cd backend
python add_default_categories.py
```

### Backend not starting?
```bash
cd backend
python manage.py migrate
python manage.py runserver
```

### Frontend not starting?
```bash
cd frontend
npm install
npm run dev
```

---

## 📝 Important Files

- `add_categories.bat` - Add default categories
- `create_admin.bat` - Create admin user (optional)
- `NO_LOGIN_SETUP.md` - Login bypass info
- `CATEGORIES_SETUP.md` - Categories setup guide

---

## 🎨 Tech Stack

**Frontend:**
- React + Vite
- React Router
- Axios
- Lucide Icons
- Custom CSS (Glassmorphism design)

**Backend:**
- Django 4.x
- Django REST Framework
- SQLite Database
- CORS enabled

---

## 💡 Tips

1. **Categories pehle add karo** - Product add karne se pehle
2. **Product Code unique rakho** - Duplicate codes allowed nahi hain
3. **Min Stock Limit set karo** - Low stock alerts ke liye
4. **Transactions use karo** - Stock IN/OUT track karne ke liye

---

## 🎉 Ready to Use!

Bas backend aur frontend start karo, aur use karna shuru karo!

**Happy Managing! 📦✨**
