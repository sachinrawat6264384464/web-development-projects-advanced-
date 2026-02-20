# 🔴 ERROR: "Error loading categories. Check console for details."

## ❌ What This Error Means

Ye error tab aata hai jab:
1. **Backend server running nahi hai** (Most Common!)
2. Backend URL galat hai
3. CORS issue hai
4. Network connection problem hai

---

## ✅ SOLUTION - Step by Step

### STEP 1: Check if Backend is Running

**Option A: Run Diagnostic Script**
```bash
# Double-click this file:
CHECK_BACKEND.bat
```

**Option B: Manual Check**

Open browser and go to:
```
http://localhost:8000/api/categories/
```

**Expected Result:**
- ✅ Should show JSON: `[]` or `[{...}]`
- ❌ If "Unable to connect" or "ERR_CONNECTION_REFUSED" → Backend NOT running!

---

### STEP 2: Start Backend Server

**Open a NEW terminal/command prompt:**

```bash
cd "c:\Users\Dell 5490T\Desktop\new project\backend"
python manage.py runserver
```

**Expected Output:**
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK.
```

**IMPORTANT:** Keep this terminal OPEN! Don't close it!

---

### STEP 3: Verify Backend is Working

**Test 1: Open in browser:**
```
http://localhost:8000/api/categories/
```

Should show: `[]` (empty array) or list of categories

**Test 2: Check Django admin:**
```
http://localhost:8000/admin/
```

Should show Django admin login page

---

### STEP 4: Start Frontend (if not running)

**Open ANOTHER NEW terminal:**

```bash
cd "c:\Users\Dell 5490T\Desktop\new project\frontend"
npm run dev
```

**Expected Output:**
```
Local: http://localhost:5173/
```

**IMPORTANT:** Keep this terminal OPEN too!

---

### STEP 5: Test Again

1. **Refresh browser** (Ctrl + R)
2. **Go to:** `http://localhost:5173/products`
3. **Click "Add Product"**
4. **Check console** (F12)

**Expected:**
- ✅ Should see: `Categories loaded: 0` (if no categories)
- ✅ Should see: `Categories loaded: 5` (if categories exist)
- ❌ If still error, check next steps

---

## 🔍 DETAILED TROUBLESHOOTING

### Error: "ERR_CONNECTION_REFUSED"

**Problem:** Backend is NOT running

**Solution:**
```bash
cd backend
python manage.py runserver
```

---

### Error: "Network Error"

**Problem:** Backend URL is wrong or backend not accessible

**Check:**
1. Backend running on port 8000?
2. Frontend trying to connect to `http://localhost:8000`?

**Fix:** Check `frontend/src/api.js`:
```javascript
baseURL: 'http://localhost:8000/api/',
```

---

### Error: "404 Not Found"

**Problem:** API endpoint doesn't exist

**Check:**
```
http://localhost:8000/api/categories/
```

Should work. If 404, check `backend/inventory/urls.py`

---

### Error: "CORS Error"

**Problem:** CORS not configured

**Fix:** Already done in `settings.py`:
```python
CORS_ALLOW_ALL_ORIGINS = True
```

If still issue, add to `settings.py`:
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
```

---

## 📋 COMPLETE STARTUP CHECKLIST

Follow this EXACT sequence:

### Terminal 1 - Backend:
```bash
cd "c:\Users\Dell 5490T\Desktop\new project\backend"
python manage.py runserver
```
✅ Should show: "Starting development server..."
✅ Keep terminal OPEN

### Terminal 2 - Frontend:
```bash
cd "c:\Users\Dell 5490T\Desktop\new project\frontend"
npm run dev
```
✅ Should show: "Local: http://localhost:5173/"
✅ Keep terminal OPEN

### Browser - Test Backend:
```
http://localhost:8000/api/categories/
```
✅ Should show JSON (even if empty `[]`)

### Browser - Test Frontend:
```
http://localhost:5173/
```
✅ Should show Dashboard

### Browser - Test Categories:
```
http://localhost:5173/categories
```
✅ Should show categories page (may be empty)

---

## 🎯 QUICK FIX COMMANDS

### If Backend Won't Start:
```bash
cd backend
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

### If Frontend Won't Start:
```bash
cd frontend
npm install
npm run dev
```

### If Port Already in Use:
```bash
# Backend on different port:
python manage.py runserver 8001

# Then update frontend/src/api.js:
baseURL: 'http://localhost:8001/api/',
```

---

## ✅ SUCCESS INDICATORS

You'll know it's working when:

1. ✅ Backend terminal shows: "GET /api/categories/ 200"
2. ✅ Browser console shows: "Categories loaded: X"
3. ✅ No red errors in console
4. ✅ `http://localhost:8000/api/categories/` shows JSON
5. ✅ Category dropdown shows options (after adding categories)

---

## 🆘 STILL NOT WORKING?

### Take Screenshots of:

1. **Backend terminal** - Full output
2. **Frontend terminal** - Full output
3. **Browser console** (F12 → Console tab)
4. **Network tab** (F12 → Network → filter: categories)
5. **This URL in browser:** `http://localhost:8000/api/categories/`

### Check These:

- [ ] Backend terminal is OPEN and running
- [ ] Frontend terminal is OPEN and running
- [ ] No errors in backend terminal
- [ ] No errors in frontend terminal
- [ ] `http://localhost:8000/api/categories/` works in browser
- [ ] Browser console shows what error exactly

---

## 💡 MOST COMMON SOLUTION

**99% of the time:**

1. Backend was not running
2. Start backend: `cd backend && python manage.py runserver`
3. Refresh browser
4. Problem solved! ✅

---

**Start from STEP 1 and follow exactly!** 🎯
