import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', path: '/dashboard' },
    { id: 'vehicle-details', label: 'Vehicle Details', icon: '🚗', path: '/vehicle-details' },
    { id: 'add-employee', label: 'Add Employee', icon: '👥', path: '/add-employee' },
    { id: 'export-data', label: 'Export Data', icon: '📤', path: '/export-data' },
    { id: 'add-admin', label: 'Add Admin', icon: '👑', path: '/add-admin' },
    { id: 'set-amount', label: 'Set Amount', icon: '💰', path: '/set-amount' },
    { id: 'logout', label: 'Logout', icon: '🚪', path: '/logout', action: logout }
  ];

  const handleNavigation = (item) => {
    if (item.action) {
      item.action();
    } else {
      navigate(item.path);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-64 bg-gray-50 text-gray-800 min-h-screen flex flex-col border-r border-gray-200">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">B</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold">Bike Stand</h1>
            <p className="text-sm text-gray-500">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavigation(item)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
              isActive(item.path) 
                ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500' 
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            } ${item.id === 'logout' ? 'mt-8 border-t border-gray-200 pt-4' : ''}`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          © 2024 Bike Stand System
        </p>
        <p className="text-xs text-gray-400 text-center mt-1">
          v1.0.0
        </p>
      </div>
    </div>
  );
};



export default Sidebar;