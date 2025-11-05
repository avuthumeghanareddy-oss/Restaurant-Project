# Restaurant Backend API

## Setup
```bash
npm install
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user

### Menu
- `GET /api/menu` - Get menu items (optional: ?category=Main Courses&search=burger)
- `GET /api/categories` - Get all categories

### Cart (Requires Authentication)
- `POST /api/cart/add` - Add item to cart
- `GET /api/cart` - Get user's cart
- `PUT /api/cart/update` - Update item quantity
- `DELETE /api/cart/remove/:itemId` - Remove item from cart

## Usage
Server runs on http://localhost:5000