import React, { useState, useEffect } from 'react';
import FoodCard from '../components/FoodCard';
import { getMenuItems, getCategories } from '../utils/apiHelpers';

const Home = ({ searchTerm }) => {
  const [activeCategory, setActiveCategory] = useState('Starters');
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchMenuItems();
  }, [activeCategory, searchTerm]);

  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      // Error already handled by apiHelpers
    }
  };

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      if (searchTerm) {
        // Global search across all categories
        const data = await getMenuItems(null, searchTerm);
        setMenuItems(data);
      } else {
        // Category-specific items
        const data = await getMenuItems(activeCategory, null);
        setMenuItems(data);
      }
    } catch (error) {
      // Error already handled by apiHelpers
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-vintage-cream">
      {/* Hero Section */}
      <section className="bg-vintage-navy text-vintage-cream py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Welcome to Megha's Kitchen
          </h1>
          <p className="text-xl mb-8 text-vintage-brown">
            Experience the finest vintage culinary delights crafted with love and tradition
          </p>
          <p className="text-lg text-vintage-brown">Serving happiness since 1985</p>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Category Navigation - Hide when searching */}
          {!searchTerm && (
            <div className="flex flex-wrap justify-center mb-12 gap-4">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                    activeCategory === category
                      ? 'bg-vintage-mustard text-vintage-navy'
                      : 'bg-white text-vintage-navy border-2 border-vintage-mustard hover:bg-vintage-mustard hover:text-vintage-navy'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          {/* Current Section Title */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-vintage-navy">
              {searchTerm ? `Search Results for "${searchTerm}"` : activeCategory}
            </h2>
          </div>
          
          {/* Menu Items */}
          {loading ? (
            <div className="text-center py-8">
              <p className="text-vintage-navy">Loading menu items...</p>
            </div>
          ) : menuItems.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-vintage-brown">No items found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems.map(item => (
                <FoodCard key={item.id} food={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-vintage-mustard py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-vintage-navy mb-8">
            Our Story
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-vintage-navy mb-6">
              For over three decades, Megha's Kitchen has been serving authentic, 
              home-style cooking with a vintage charm that takes you back to simpler times. 
              Our recipes have been passed down through generations, ensuring every dish 
              carries the warmth of tradition.
            </p>
            <p className="text-lg text-vintage-navy">
              From our family to yours, we invite you to experience the magic of 
              vintage flavors and timeless hospitality.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;