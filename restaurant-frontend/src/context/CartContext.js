import React, { createContext, useContext, useState, useEffect } from 'react';
import { addToCart as addToCartAPI, getCart, updateCartItem, removeFromCart } from '../utils/apiHelpers';
import { useAuth } from './AuthContext';
import { showError } from '../components/ErrorNotification';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const { isAuthenticated } = useAuth();

  const fetchCart = async () => {
    if (!isAuthenticated) return;
    try {
      const items = await getCart();
      setCartItems(items);
    } catch (error) {
      // Error already handled by apiHelpers
    }
  };

  useEffect(() => {
    fetchCart();
  }, [isAuthenticated]);

  const addToCart = async (item) => {
    if (!isAuthenticated) {
      showError('Please login to add items to cart');
      return;
    }
    try {
      await addToCartAPI(item.id);
      fetchCart();
    } catch (error) {
      // Error already handled by apiHelpers
    }
  };

  const removeFromCartHandler = async (id) => {
    try {
      await removeFromCart(id);
      fetchCart();
    } catch (error) {
      // Error already handled by apiHelpers
    }
  };

  const updateQuantity = async (id, quantity) => {
    try {
      await updateCartItem(id, quantity);
      fetchCart();
    } catch (error) {
      // Error already handled by apiHelpers
    }
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getItemCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart: removeFromCartHandler,
    updateQuantity,
    getTotalPrice,
    getItemCount,
    fetchCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};