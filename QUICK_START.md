# 🚀 Quick Start Guide - DailyLifeHub

## Prerequisites Setup (Do This First!)

### 1. MongoDB Atlas Setup (5 minutes)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a new project
4. Create a free cluster (choose your nearest region)
5. Create a user with username and password
6. Whitelist your IP address (or allow all IPs for testing)
7. Get connection string:
   - Click "Connect" → "Drivers"
   - Copy the connection string
   - Replace `<username>` and `<password>` with your credentials
   - Replace `<database>` with `dailylifehub`

Example: `mongodb+srv://user:password@cluster0.xxxxx.mongodb.net/dailylifehub`

### 2. Environment Configuration

**Backend Configuration:**

Create file: `backend/.env`
```
MONGO_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/dailylifehub
JWT_SECRET=your_super_secret_key_123_at_least_12_chars
PORT=5000
```

**Frontend Configuration:**

No .env needed! Frontend uses `http://localhost:5000` by default.

---

## 🔧 Running the Application

### Terminal 1: Start Backend

```bash
cd c:\Users\Student\Documents\DailyLifeHub\backend
npm install
npm run dev
```

You should see:
```
[nodemon] starting `node src/index.js`
Server running on port 5000
MongoDB Connected
```

### Terminal 2: Start Frontend

```bash
cd c:\Users\Student\Documents\DailyLifeHub\frontend
npm install
npm run dev
```

You should see:
```
VITE v7.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

---

## ✅ Verification Checklist

- [ ] Backend running on `http://localhost:5000`
- [ ] Frontend running on `http://localhost:5173`
- [ ] MongoDB connected in backend console
- [ ] No errors in browser console (F12)
- [ ] No errors in terminal

---

## 🧪 Test the App

### 1. Register (Sign Up)
```
Email: testuser@example.com
Name: Test User
Password: password123
Confirm: password123
```

### 2. Login
```
Email: testuser@example.com
Password: password123
```

### 3. Test Dashboard
- Should show 0 tasks, 0 completed tasks
- Should be empty pending tasks and habits sections

### 4. Create a Task
- Click "New Task"
- Title: "Buy groceries"
- Priority: Medium
- Due Date: Tomorrow
- Click "Create"

### 5. Create an Expense
- Go to Expenses tab
- Click "Add Expense"
- Amount: 500
- Category: Food
- Click "Add"

### 6. Create a Habit
- Go to Habits tab
- Click "New Habit"
- Name: "Morning Exercise"
- Frequency: Daily
- Click "Create"

### 7. Track Habit
- Click "Mark Complete"
- Should show streak of 1
- Button should change to "Completed Today"
- Tomorrow you can mark it again

### 8. Check Dashboard
- Task count should be 1
- Expense total should be 500
- Habit should show in sidebar

---

## 🛑 Common Issues & Solutions

### Issue: "MongoDB Connected" doesn't show

**Solution:**
1. Check `.env` file in backend folder
2. Verify MONGO_URI is correct
3. Check IP address is whitelisted in MongoDB Atlas
4. Try connection string with `retryWrites=true&w=majority` at the end

```
MONGO_URI=mongodb+srv://user:password@cluster.xxxxx.mongodb.net/dailylifehub?retryWrites=true&w=majority
```

### Issue: "Cannot GET /api/tasks"

**Solution:**
1. Check backend is running
2. Check Terminal 2 shows frontend on port 5173
3. Refresh page
4. Check browser Network tab (F12) for API calls

### Issue: "npm install" fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install
```

### Issue: Port 5000 already in use

**Solution:**
```bash
# Change port in backend/.env
PORT=5001

# Or kill process using port 5000 (Windows):
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Issue: "react-feather not found"

**Solution:**
In frontend folder:
```bash
npm install react-feather
npm run dev
```

---

## 📱 Test on Mobile

### Using your phone:

1. Get your computer's IP address:
```bash
ipconfig
# Look for IPv4 Address (e.g., 192.168.x.x)
```

2. On your phone, visit:
```
http://192.168.x.x:5173
```

3. Test all features on mobile:
- Navigation menu should collapse
- Forms should be mobile-friendly
- Touch interactions should work

---

## 🎯 Next Steps

After successful setup:

1. **Create your own account** with real email
2. **Test all features**:
   - Create 5-10 tasks
   - Log daily expenses
   - Set up 3-4 habits
   - Track for a week
3. **Check browser console** (F12) for any warnings
4. **Try on mobile** with same IP address

---

## 📞 Getting Help

### Check these files for reference:
- `backend/.env` - Environment variables
- `frontend/vite.config.js` - Frontend port config
- `backend/src/index.js` - Backend startup
- `frontend/src/main.jsx` - Frontend startup

### Test API directly:

Open browser and visit:
```
http://localhost:5000
```

Should see: "DailyLife Hub Backend Running"

---

## 🎉 Success!

When everything is working:
- ✅ Sign up/Login works
- ✅ Create tasks/expenses/habits
- ✅ Dashboard shows real-time updates
- ✅ Responsive on all devices
- ✅ No console errors

**Congratulations! Your DailyLifeHub is ready!** 🚀

---

**Need to restart?**
```bash
# Terminal 1 (Ctrl+C to stop, then):
npm run dev

# Terminal 2 (Ctrl+C to stop, then):
npm run dev
```

Both servers hot-reload, so you can edit code and see changes immediately!
