import React from 'react';
import { useCart } from '../context/CartContext';

const Cart = ({ isOpen, onClose }) => {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-vintage-cream rounded-lg p-6 max-w-md w-full mx-4 max-h-96 overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-vintage-navy">Your Cart</h2>
          <button 
            onClick={onClose}
            className="text-vintage-brown hover:text-vintage-navy text-2xl"
          >
            ×
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className="text-vintage-brown text-center py-8">Your cart is empty</p>
        ) : (
          <>
            <div className="space-y-4 mb-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-center justify-between border-b border-vintage-brown pb-2">
                  <div className="flex items-center space-x-3">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div>
                      <h4 className="font-semibold text-vintage-navy">{item.name}</h4>
                      <p className="text-sm text-vintage-brown">${item.price}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="bg-vintage-mustard w-8 h-8 rounded-full flex items-center justify-center hover:opacity-90 text-vintage-navy font-bold"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-vintage-navy">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="bg-vintage-mustard w-8 h-8 rounded-full flex items-center justify-center hover:opacity-90 text-vintage-navy font-bold"
                    >
                      +
                    </button>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 ml-2"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-vintage-brown pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-bold text-vintage-navy">Total: ${getTotalPrice().toFixed(2)}</span>
              </div>
              <button className="w-full bg-vintage-mustard text-vintage-navy py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;