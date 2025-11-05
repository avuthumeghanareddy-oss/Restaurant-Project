import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Header = ({ onLoginClick, onCartClick, searchTerm, onSearchChange }) => {
  const { user, logout } = useAuth();
  const { getItemCount } = useCart();

  return (
    <header className="bg-vintage-navy text-vintage-cream shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Megha's Kitchen
            </h1>
            <p className="text-sm text-vintage-brown">Vintage Culinary Experience</p>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <input
              type="text"
              placeholder="Search all menu items..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border-2 border-vintage-brown focus:outline-none focus:border-vintage-mustard text-vintage-navy"
            />
          </div>
          
          <nav className="flex items-center space-x-6">
            <button 
              onClick={onCartClick}
              className="relative bg-vintage-mustard text-vintage-navy px-4 py-2 rounded-lg hover:opacity-90 transition-opacity font-semibold"
            >
              Cart
              {getItemCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                  {getItemCount()}
                </span>
              )}
            </button>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-vintage-mustard">Welcome, {user.name}</span>
                <button 
                  onClick={logout}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={onLoginClick}
                className="bg-vintage-mustard text-vintage-navy px-6 py-2 rounded-lg hover:opacity-90 transition-opacity font-semibold"
              >
                Login
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;