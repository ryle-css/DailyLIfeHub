import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { Menu, X, LogOut } from "react-feather";

export default function Layout({ children }) {
  const { user, logout } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${mobileMenuOpen ? 'block' : 'hidden'} md:block fixed md:static w-64 bg-white shadow-lg p-6 h-screen overflow-y-auto md:overflow-visible z-40`}>
        <div className="flex justify-between items-center md:hidden mb-6">
          <h2 className="text-2xl font-bold text-blue-600">DailyLifeHub</h2>
          <button onClick={() => setMobileMenuOpen(false)} className="text-gray-700">
            <X size={24} />
          </button>
        </div>

        <h2 className="hidden md:block text-2xl font-bold text-blue-600 mb-8">DailyLifeHub</h2>

        <nav className="space-y-4">
          <Link
            to="/dashboard"
            className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            📊 Dashboard
          </Link>
          <Link
            to="/tasks"
            className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            📋 Tasks
          </Link>
          <Link
            to="/expenses"
            className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            💰 Expenses
          </Link>
          <Link
            to="/habits"
            className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            🎯 Habits
          </Link>
        </nav>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="px-4 py-3 bg-blue-50 rounded-lg mb-4">
            <p className="text-sm text-gray-600">Logged in as</p>
            <p className="font-semibold text-gray-800">{user?.name}</p>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition flex items-center justify-center gap-2 font-semibold"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <div className="bg-white shadow-sm sticky top-0 z-20">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-gray-800 flex-1 text-center md:text-left">DailyLifeHub</h1>
            <div className="w-8" />
          </div>
        </div>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-gray-300 py-6 text-center text-sm">
          <p>© 2025 DailyLifeHub. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
