import React from "react";
import Dashboard from "./dashbord";
function Header({ onLogout }) {
  return (
    <header className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-600">MyApp</h1>
      <nav className="flex items-center space-x-4">
        <a href="/dashboard"  className="text-gray-600 hover:text-blue-600 font-medium">
          Dashboard
        </a>
        <a href="/profile" className="text-gray-600 hover:text-blue-600 font-medium">
          Profile
        </a>
        <button
          onClick={onLogout}
          className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Logout
        </button>
      </nav>
    </header>
  );
}

export default Header;