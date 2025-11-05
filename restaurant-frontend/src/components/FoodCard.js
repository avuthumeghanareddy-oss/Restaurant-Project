import React from 'react';
import { useCart } from '../context/CartContext';

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-vintage-brown hover:shadow-xl transition-shadow">
      <div className="h-48 overflow-hidden relative">
        <img 
          src={food.image} 
          alt={food.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
            food.isVeg 
              ? 'bg-green-500 text-white' 
              : 'bg-red-500 text-white'
          }`}>
            {food.isVeg ? '🟢 VEG' : '🔴 NON-VEG'}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-vintage-navy mb-2">{food.name}</h3>
        <p className="text-vintage-brown mb-4 text-sm">{food.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-vintage-navy">${food.price}</span>
          <button 
            onClick={() => addToCart(food)}
            className="bg-vintage-mustard text-vintage-navy px-4 py-2 rounded-lg hover:opacity-90 transition-opacity font-semibold"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;