import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../api";
import { Trash2, Edit2, Plus, Check } from "react-feather";

export default function Habits() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    color: "blue",
    frequency: "daily"
  });

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    try {
      setLoading(true);
      const res = await api.get("/habits");
      setHabits(res.data);
    } catch (err) {
      console.error("Error fetching habits:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/habits/${editingId}`, formData);
      } else {
        await api.post("/habits", formData);
      }
      setFormData({ name: "", description: "", color: "blue", frequency: "daily" });
      setEditingId(null);
      setShowForm(false);
      fetchHabits();
    } catch (err) {
      alert("Error saving habit");
    }
  };

  const handleEdit = (habit) => {
    setFormData(habit);
    setEditingId(habit._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this habit?")) {
      try {
        await api.delete(`/habits/${id}`);
        fetchHabits();
      } catch (err) {
        alert("Error deleting habit");
      }
    }
  };

  const handleComplete = async (id) => {
    try {
      await api.post(`/habits/${id}/complete`);
      fetchHabits();
    } catch (err) {
      alert(err.response?.data?.msg || "Error completing habit");
    }
  };

  const colorClasses = {
    blue: "bg-blue-100 border-blue-300",
    green: "bg-green-100 border-green-300",
    red: "bg-red-100 border-red-300",
    purple: "bg-purple-100 border-purple-300",
    yellow: "bg-yellow-100 border-yellow-300"
  };

  const colorText = {
    blue: "text-blue-700",
    green: "text-green-700",
    red: "text-red-700",
    purple: "text-purple-700",
    yellow: "text-yellow-700"
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold text-gray-800">Habit Tracker</h1>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setFormData({ name: "", description: "", color: "blue", frequency: "daily" });
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Plus size={20} /> New Habit
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">{editingId ? "Edit Habit" : "Add Habit"}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Habit name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
              <textarea
                placeholder="Description (optional)"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 h-20"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="blue">Blue</option>
                  <option value="green">Green</option>
                  <option value="red">Red</option>
                  <option value="purple">Purple</option>
                  <option value="yellow">Yellow</option>
                </select>
                <select
                  value={formData.frequency}
                  onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  {editingId ? "Update" : "Create"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Habits grid */}
        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : habits.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No habits yet. Create one to get started!</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {habits.map(habit => (
              <div
                key={habit._id}
                className={`border-2 p-6 rounded-lg ${colorClasses[habit.color]}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className={`text-xl font-bold ${colorText[habit.color]}`}>{habit.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{habit.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(habit)}
                      className="text-blue-600 hover:bg-white p-2 rounded transition"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(habit._id)}
                      className="text-red-600 hover:bg-white p-2 rounded transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-white bg-opacity-60 p-3 rounded">
                    <p className="text-xs text-gray-600">Current Streak</p>
                    <p className="text-2xl font-bold text-gray-800">{habit.currentStreak}</p>
                  </div>
                  <div className="bg-white bg-opacity-60 p-3 rounded">
                    <p className="text-xs text-gray-600">Best Streak</p>
                    <p className="text-2xl font-bold text-gray-800">{habit.longestStreak}</p>
                  </div>
                </div>

                {/* Last completed */}
                <div className="text-sm text-gray-600 mb-4">
                  {habit.lastCompletedDate ? (
                    <>Last completed: {new Date(habit.lastCompletedDate).toLocaleDateString()}</>
                  ) : (
                    <>Not yet completed</>
                  )}
                </div>

                {/* Complete button */}
                <button
                  onClick={() => handleComplete(habit._id)}
                  className={`w-full py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition ${
                    habit.lastCompletedDate && new Date(habit.lastCompletedDate).toDateString() === new Date().toDateString()
                      ? "bg-white text-gray-700 cursor-not-allowed opacity-50"
                      : `bg-${habit.color}-600 hover:bg-${habit.color}-700 text-white`
                  }`}
                  disabled={habit.lastCompletedDate && new Date(habit.lastCompletedDate).toDateString() === new Date().toDateString()}
                >
                  <Check size={18} />
                  {habit.lastCompletedDate && new Date(habit.lastCompletedDate).toDateString() === new Date().toDateString()
                    ? "Completed Today"
                    : "Mark Complete"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
