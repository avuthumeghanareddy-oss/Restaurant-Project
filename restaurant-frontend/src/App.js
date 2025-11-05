import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './components/Cart';
import ErrorNotification from './components/ErrorNotification';
import './index.css';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleLoginClick = () => {
    setShowLogin(true);
    setShowRegister(false);
  };

  const handleRegisterClick = () => {
    setShowRegister(true);
    setShowLogin(false);
  };

  const handleCloseModals = () => {
    setShowLogin(false);
    setShowRegister(false);
  };

  const handleCartClick = () => {
    setShowCart(true);
  };

  const handleCloseCart = () => {
    setShowCart(false);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="App">
          <Header 
            onLoginClick={handleLoginClick}
            onCartClick={handleCartClick}
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
          />
          
          <Home searchTerm={searchTerm} />

          {showLogin && (
            <Login 
              onClose={handleCloseModals}
              onSwitchToRegister={handleRegisterClick}
            />
          )}

          {showRegister && (
            <Register 
              onClose={handleCloseModals}
              onSwitchToLogin={handleLoginClick}
            />
          )}

          <Cart 
            isOpen={showCart}
            onClose={handleCloseCart}
          />

          <ErrorNotification />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;