# DailyLifeHub 🎯

A comprehensive daily life management application to track tasks, expenses, and habits all in one place. Built with Node.js/Express backend and React frontend.

## 📋 Features

### ✅ Task Management
- Create, read, update, delete tasks
- Set priority levels (low, medium, high)
- Add due dates and categories
- Track task status (pending, in-progress, completed)
- Add tags to tasks for better organization
- Dashboard with task statistics

### 💰 Expense Tracker
- Log all expenses with categories
- Track spending by category
- Multiple payment methods
- View expense summary and analytics
- Quick add/edit/delete functionality

### 🎯 Habit Tracker
- Create daily or weekly habits
- Track current and longest streaks
- Mark habits as completed
- Prevent duplicate completions on same day
- Visual streak tracking

### 👤 User Authentication
- Secure registration and login
- JWT token-based authentication
- Password hashing with bcrypt
- Token persistence with localStorage

## 🛠️ Tech Stack

**Backend:**
- Node.js & Express.js
- MongoDB Atlas
- JWT for authentication
- bcrypt for password hashing
- CORS enabled for frontend communication

**Frontend:**
- React 18.2
- Vite (fast build tool)
- Tailwind CSS (styling)
- React Router (navigation)
- Axios (API calls)
- React Feather (icons)

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (free tier available)

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in backend root:
```
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key
PORT=5000
```

Get MongoDB URI:
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get connection string and add username/password

Start backend:
```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
```

Start frontend:
```bash
npm run dev
```

Frontend will be available at `http://localhost:5173`

## 🚀 Usage

### 1. Register/Login
- Navigate to http://localhost:5173
- Create new account with email and password (min 6 characters)
- Or login with existing credentials

### 2. Dashboard
- View all your statistics at a glance
- See pending tasks and active habits
- Completion percentage for tasks
- Quick access to all modules

### 3. Tasks
- Click "New Task" to create
- Set title, description, priority, due date, category, and tags
- Click checkbox to mark complete
- Edit or delete tasks anytime
- Filter by status (all, pending, in-progress, completed)

### 4. Expenses
- Click "Add Expense" to log spending
- Select category (food, transport, entertainment, etc)
- Choose payment method
- View expense summary by category
- Edit or delete entries

### 5. Habits
- Click "New Habit" to create
- Set daily or weekly frequency
- Choose color for visual identification
- Click "Mark Complete" to track
- View current streak and best streak
- Can only mark complete once per day

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/me` - Get current user info

### Tasks
- `GET /api/tasks` - Get all tasks (with filters)
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/tasks/stats/summary` - Get task statistics

### Expenses
- `GET /api/expenses` - Get all expenses
- `POST /api/expenses` - Create expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense
- `GET /api/expenses/summary/monthly` - Get expense summary

### Habits
- `GET /api/habits` - Get all habits
- `POST /api/habits` - Create habit
- `PUT /api/habits/:id` - Update habit
- `DELETE /api/habits/:id` - Delete habit
- `POST /api/habits/:id/complete` - Mark habit as completed

## 📱 Responsive Design

The application is fully responsive and works perfectly on:
- ✅ Desktop (1200px+)
- ✅ Tablets (768px - 1199px)
- ✅ Mobile (320px - 767px)

Mobile features:
- Hamburger menu for navigation
- Touch-friendly buttons and inputs
- Optimized card layouts
- Full-screen forms

## 🔐 Security

- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens with 1-hour expiry
- Protected routes require authentication
- CORS configured for development
- Input validation on frontend and backend

## 🎨 UI/UX Features

- **Modern Design**: Clean, gradient backgrounds, smooth transitions
- **Color Coded**: Priority levels, categories, habits have visual indicators
- **Error Handling**: User-friendly error messages
- **Loading States**: Visual feedback during async operations
- **Empty States**: Helpful messages when no data available
- **Responsive Cards**: Grid layouts that adapt to screen size

## 🧪 Testing

Test the app with sample data:

1. **Register**: Create account with email
2. **Add Tasks**: Create tasks with different priorities
3. **Complete Tasks**: Mark some as completed
4. **Log Expenses**: Add various expense categories
5. **Create Habits**: Set up daily habits and mark complete
6. **View Dashboard**: See all stats update in real-time

## 📝 Environment Variables

### Backend (.env)
```
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/dailylifehub
JWT_SECRET=your_secret_key_here_minimum_12_characters
PORT=5000
```

### Frontend (vite.config.js)
```javascript
server: {
  port: 5173,
  host: 'localhost'
}
```

## 🐛 Troubleshooting

### "Cannot find module" errors
```bash
# Delete node_modules and reinstall
rm -r node_modules
npm install
```

### "Database connection failed"
- Check MONGO_URI in .env
- Ensure IP whitelist includes your current IP in MongoDB Atlas
- Verify database credentials

### "CORS error"
- Backend CORS is configured to accept requests from localhost:5173
- Ensure both servers are running

### "Port already in use"
```bash
# Change ports in .env (backend) and vite.config.js (frontend)
```

## 📈 Future Enhancements

- [ ] Analytics dashboard with charts
- [ ] Weather API integration
- [ ] Social sharing of achievements
- [ ] Monthly/yearly reports
- [ ] Data export (CSV, PDF)
- [ ] Recurring tasks
- [ ] Habit reminders/notifications
- [ ] Dark mode
- [ ] Multi-user collaboration

## 📄 License

MIT License - Free to use and modify

## 👨‍💻 Support

For issues and questions:
1. Check this README first
2. Review error messages carefully
3. Check browser console (F12) for errors
4. Verify both servers are running

## 🎯 Development Tips

- Use browser DevTools (F12) to debug
- Check Network tab to see API calls
- Use Redux DevTools if state issues occur
- Test on different screen sizes with responsive design mode

---

**Made with ❤️ for better daily life management**
