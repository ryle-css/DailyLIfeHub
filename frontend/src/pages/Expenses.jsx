import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../api";
import { Trash2, Edit2, Plus } from "react-feather";

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [summary, setSummary] = useState({});
  const [formData, setFormData] = useState({
    amount: "",
    category: "food",
    description: "",
    paymentMethod: "cash",
    notes: ""
  });

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const res = await api.get("/expenses");
      setExpenses(res.data);
      
      // Calculate summary
      const byCategory = {};
      let total = 0;
      res.data.forEach(exp => {
        byCategory[exp.category] = (byCategory[exp.category] || 0) + exp.amount;
        total += exp.amount;
      });
      setSummary({ total, byCategory });
    } catch (err) {
      console.error("Error fetching expenses:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/expenses/${editingId}`, formData);
      } else {
        await api.post("/expenses", formData);
      }
      setFormData({ amount: "", category: "food", description: "", paymentMethod: "cash", notes: "" });
      setEditingId(null);
      setShowForm(false);
      fetchExpenses();
    } catch (err) {
      alert("Error saving expense");
    }
  };

  const handleEdit = (expense) => {
    setFormData(expense);
    setEditingId(expense._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this expense?")) {
      try {
        await api.delete(`/expenses/${id}`);
        fetchExpenses();
      } catch (err) {
        alert("Error deleting expense");
      }
    }
  };

  const categoryEmoji = {
    food: "🍔",
    transport: "🚗",
    entertainment: "🎬",
    utilities: "💡",
    health: "⚕️",
    shopping: "🛍️",
    other: "📌"
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold text-gray-800">Expense Tracker</h1>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setFormData({ amount: "", category: "food", description: "", paymentMethod: "cash", notes: "" });
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Plus size={20} /> Add Expense
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 font-semibold mb-2">Total Spent</h3>
            <p className="text-3xl font-bold text-blue-600">₹{summary.total?.toFixed(2) || "0.00"}</p>
          </div>
          {Object.entries(summary.byCategory || {}).slice(0, 3).map(([category, amount]) => (
            <div key={category} className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-600 font-semibold mb-2 capitalize">{categoryEmoji[category]} {category}</h3>
              <p className="text-2xl font-bold text-gray-800">₹{amount.toFixed(2)}</p>
            </div>
          ))}
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">{editingId ? "Edit Expense" : "Add Expense"}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="number"
                  placeholder="Amount"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  step="0.01"
                  required
                />
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="food">🍔 Food</option>
                  <option value="transport">🚗 Transport</option>
                  <option value="entertainment">🎬 Entertainment</option>
                  <option value="utilities">💡 Utilities</option>
                  <option value="health">⚕️ Health</option>
                  <option value="shopping">🛍️ Shopping</option>
                  <option value="other">📌 Other</option>
                </select>
              </div>
              <input
                type="text"
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="cash">Cash</option>
                  <option value="card">Card</option>
                  <option value="online">Online</option>
                </select>
                <input
                  type="text"
                  placeholder="Notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  {editingId ? "Update" : "Add"}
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

        {/* Expenses list */}
        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : expenses.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No expenses recorded</div>
        ) : (
          <div className="space-y-3">
            {expenses.map(expense => (
              <div key={expense._id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-3xl">{categoryEmoji[expense.category]}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{expense.description || expense.category}</h3>
                      <p className="text-sm text-gray-500">{new Date(expense.date).toLocaleDateString()} • {expense.paymentMethod}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-800">₹{expense.amount.toFixed(2)}</p>
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => handleEdit(expense)}
                        className="text-blue-600 hover:bg-blue-50 p-2 rounded transition"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(expense._id)}
                        className="text-red-600 hover:bg-red-50 p-2 rounded transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
