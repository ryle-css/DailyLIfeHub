import { useEffect, useState, useContext } from "react";
import Layout from "../components/Layout";
import api from "../api";
import { AuthContext } from "../context/AuthContext";
import { TrendingUp, CheckCircle, AlertCircle, Calendar } from "react-feather";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0, inProgress: 0 });
  const [recentTasks, setRecentTasks] = useState([]);
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [tasksRes, habitsRes] = await Promise.all([
        api.get("/tasks/stats/summary"),
        api.get("/habits")
      ]);
      
      setStats(tasksRes.data);
      setHabits(habitsRes.data.slice(0, 5));

      // Fetch recent tasks
      const taskListRes = await api.get("/tasks?status=pending");
      setRecentTasks(taskListRes.data.slice(0, 5));
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  const completionPercentage = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
  const activeHabits = habits.filter(h => h.isActive).length;

  return (
    <Layout>
      <div className="space-y-8">
        {/* Welcome */}
        <div>
          <h1 className="text-4xl font-bold text-gray-800">Welcome, {user?.name}! 👋</h1>
          <p className="text-gray-600 mt-2">Here's what's happening with your tasks and habits.</p>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading your dashboard...</div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg shadow hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Total Tasks</p>
                    <p className="text-4xl font-bold text-blue-600 mt-2">{stats.total}</p>
                  </div>
                  <Calendar className="text-blue-300" size={40} />
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg shadow hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Completed</p>
                    <p className="text-4xl font-bold text-green-600 mt-2">{stats.completed}</p>
                    <p className="text-green-600 text-sm mt-1">{completionPercentage}% done</p>
                  </div>
                  <CheckCircle className="text-green-300" size={40} />
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-lg shadow hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">In Progress</p>
                    <p className="text-4xl font-bold text-yellow-600 mt-2">{stats.inProgress}</p>
                  </div>
                  <TrendingUp className="text-yellow-300" size={40} />
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-lg shadow hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Pending</p>
                    <p className="text-4xl font-bold text-red-600 mt-2">{stats.pending}</p>
                  </div>
                  <AlertCircle className="text-red-300" size={40} />
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Tasks */}
              <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">📋 Pending Tasks</h2>
                {recentTasks.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">No pending tasks. Great job! 🎉</div>
                ) : (
                  <div className="space-y-3">
                    {recentTasks.map(task => (
                      <div key={task._id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-800">{task.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                            <div className="flex gap-2 mt-2 flex-wrap">
                              <span className={`text-xs px-2 py-1 rounded ${
                                task.priority === "high" ? "bg-red-100 text-red-800" :
                                task.priority === "medium" ? "bg-yellow-100 text-yellow-800" :
                                "bg-green-100 text-green-800"
                              }`}>
                                {task.priority}
                              </span>
                              {task.dueDate && (
                                <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-800">
                                  Due: {new Date(task.dueDate).toLocaleDateString()}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Active Habits */}
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">🎯 Your Habits</h2>
                {habits.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">No habits yet</div>
                ) : (
                  <div className="space-y-3">
                    {habits.map(habit => (
                      <div key={habit._id} className="p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                        <h3 className="font-semibold text-gray-800">{habit.name}</h3>
                        <div className="mt-2 flex justify-between text-sm">
                          <span className="text-gray-600">Streak: <strong>{habit.currentStreak}</strong></span>
                          <span className="text-gray-600">Best: <strong>{habit.longestStreak}</strong></span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}

