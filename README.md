# ShopEasy - Full Stack E-Commerce App

React.js + Node.js + MongoDB | Cash on Delivery

---

## Prerequisites

- Node.js (v16+): https://nodejs.org
- MongoDB: https://www.mongodb.com/try/download/community (install and start it)
- Git (optional)

---

## Project Structure

```
U:\Ecommerce\
├── backend\      → Node.js + Express API (port 5000)
└── frontend\     → React.js App (port 3000)
```

---

## Setup & Run

### Step 1 — Start MongoDB
Make sure MongoDB is running on your machine (default port 27017).

### Step 2 — Backend Setup
Open a terminal in `U:\Ecommerce\backend` and run:
```
npm install
npm run dev
```
Backend runs at: http://localhost:5000

### Step 3 — Frontend Setup
Open another terminal in `U:\Ecommerce\frontend` and run:
```
npm install
npm start
```
Frontend runs at: http://localhost:3000

---

## Environment Files

Create a `.env` file inside the `backend` folder (this file is in `.gitignore` and will never be pushed to GitHub):

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_here
```

A sample template is available at `backend/.env.example`.

---

## Features

### Customer Side
- Register / Login (JWT auth)
- Browse products with search, category filter, sorting
- Product detail page with quantity selector
- Cart management (add, update quantity, remove, clear)
- Checkout with shipping address (Cash on Delivery)
- View order history

### Admin Side
- Register as Admin (select "Admin" role on Register page)
- Dashboard with stats (revenue, orders, products, users)
- Add / Edit / Delete products
- View all orders and update their status
- View and delete users

---

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login
- GET  /api/auth/me

### Products
- GET    /api/products
- GET    /api/products/categories
- GET    /api/products/:id
- POST   /api/products  [Admin]
- PUT    /api/products/:id  [Admin]
- DELETE /api/products/:id  [Admin]

### Cart
- GET    /api/cart
- POST   /api/cart/add
- PUT    /api/cart/update/:productId
- DELETE /api/cart/remove/:productId
- DELETE /api/cart/clear

### Orders
- POST /api/orders
- GET  /api/orders/my
- GET  /api/orders/:id

### Admin
- GET    /api/admin/stats
- GET    /api/admin/users
- DELETE /api/admin/users/:id
- GET    /api/admin/orders
- PUT    /api/admin/orders/:id

---

## Notes
- Change JWT_SECRET in .env to a strong random string before deploying
- Product images use URLs (just paste any image URL when adding a product)
- Payment is Cash on Delivery only
