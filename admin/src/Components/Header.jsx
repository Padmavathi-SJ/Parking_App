import React from 'react';
import { useAuth } from '../context/AuthContext';

const Header = ({ title = "Dashboard" }) => {
  const { admin } = useAuth();
  
  return (
    <header className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
      <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
      <div className="flex items-center space-x-3">
        <div className="text-right hidden md:block">
          <p className="text-sm font-medium text-gray-800">{admin?.name || 'Admin'}</p>
          <p className="text-xs text-gray-500">{admin?.email || 'admin@example.com'}</p>
        </div>
        <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center">
          <span className="text-white font-medium">
            {admin?.name?.charAt(0)?.toUpperCase() || 'A'}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;