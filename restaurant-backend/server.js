const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5000;
const JWT_SECRET = 'your-secret-key';

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory storage (replace with database in production)
let users = [];
let menuItems = [
  // Starters
  {
    id: 1,
    name: "Garlic Bread",
    description: "Crispy bread with garlic butter and herbs",
    price: 6.99,
    category: "Starters",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    name: "Chicken Wings",
    description: "Spicy buffalo wings with ranch dip",
    price: 9.99,
    category: "Starters",
    isVeg: false,
    image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400&h=300&fit=crop"
  },
  // Main Courses
  {
    id: 3,
    name: "Classic Burger",
    description: "Juicy beef patty with fresh lettuce, tomato, and our special sauce",
    price: 12.99,
    category: "Main Courses",
    isVeg: false,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    name: "Veggie Burger",
    description: "Plant-based patty with avocado and fresh vegetables",
    price: 11.99,
    category: "Main Courses",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    name: "Grilled Chicken",
    description: "Herb-marinated grilled chicken with vegetables",
    price: 15.99,
    category: "Main Courses",
    isVeg: false,
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop"
  },
  // Pasta
  {
    id: 6,
    name: "Chicken Alfredo",
    description: "Creamy alfredo pasta with grilled chicken",
    price: 14.99,
    category: "Pasta",
    isVeg: false,
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&h=300&fit=crop"
  },
  {
    id: 7,
    name: "Margherita Pasta",
    description: "Fresh tomato basil pasta with mozzarella",
    price: 12.99,
    category: "Pasta",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&h=300&fit=crop"
  },
  {
    id: 8,
    name: "Penne Arrabbiata",
    description: "Spicy tomato sauce with garlic and red peppers",
    price: 11.99,
    category: "Pasta",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=400&h=300&fit=crop"
  },
  // Salads
  {
    id: 9,
    name: "Caesar Salad",
    description: "Fresh romaine lettuce with parmesan and croutons",
    price: 9.99,
    category: "Salads",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop"
  },
  {
    id: 10,
    name: "Greek Salad",
    description: "Mixed greens with feta cheese and olives",
    price: 8.99,
    category: "Salads",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop"
  },
  // Desserts
  {
    id: 11,
    name: "Chocolate Cake",
    description: "Rich chocolate cake with creamy frosting",
    price: 7.99,
    category: "Desserts",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop"
  },
  {
    id: 12,
    name: "Cheesecake",
    description: "Classic New York style cheesecake with berry compote",
    price: 6.99,
    category: "Desserts",
    isVeg: true,
    image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400&h=300&fit=crop"
  }
];
let carts = {};

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.sendStatus(401);
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Routes

// Register
app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (users.find(user => user.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = { id: users.length + 1, name, email, password: hashedPassword };
  users.push(user);

  res.status(201).json({ message: 'User registered successfully' });
});

// Login
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(user => user.email === email);
  if (!user) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

// Get menu items
app.get('/api/menu', (req, res) => {
  const { category, search } = req.query;
  let filteredItems = menuItems;

  if (search) {
    filteredItems = filteredItems.filter(item => 
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (category && !search) {
    filteredItems = filteredItems.filter(item => item.category === category);
  }

  res.json(filteredItems);
});

// Get menu categories
app.get('/api/categories', (req, res) => {
  const categories = [...new Set(menuItems.map(item => item.category))];
  res.json(categories);
});

// Add to cart
app.post('/api/cart/add', authenticateToken, (req, res) => {
  const { itemId, quantity = 1 } = req.body;
  const userId = req.user.id;

  if (!carts[userId]) {
    carts[userId] = [];
  }

  const existingItem = carts[userId].find(item => item.itemId === itemId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    carts[userId].push({ itemId, quantity });
  }

  res.json({ message: 'Item added to cart' });
});

// Get cart
app.get('/api/cart', authenticateToken, (req, res) => {
  const userId = req.user.id;
  const userCart = carts[userId] || [];
  
  const cartWithItems = userCart.map(cartItem => {
    const menuItem = menuItems.find(item => item.id === cartItem.itemId);
    return { ...menuItem, quantity: cartItem.quantity };
  });

  res.json(cartWithItems);
});

// Update cart item quantity
app.put('/api/cart/update', authenticateToken, (req, res) => {
  const { itemId, quantity } = req.body;
  const userId = req.user.id;

  if (!carts[userId]) {
    return res.status(404).json({ message: 'Cart not found' });
  }

  const itemIndex = carts[userId].findIndex(item => item.itemId === itemId);
  if (itemIndex === -1) {
    return res.status(404).json({ message: 'Item not found in cart' });
  }

  if (quantity <= 0) {
    carts[userId].splice(itemIndex, 1);
  } else {
    carts[userId][itemIndex].quantity = quantity;
  }

  res.json({ message: 'Cart updated' });
});

// Remove from cart
app.delete('/api/cart/remove/:itemId', authenticateToken, (req, res) => {
  const itemId = parseInt(req.params.itemId);
  const userId = req.user.id;

  if (!carts[userId]) {
    return res.status(404).json({ message: 'Cart not found' });
  }

  carts[userId] = carts[userId].filter(item => item.itemId !== itemId);
  res.json({ message: 'Item removed from cart' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});