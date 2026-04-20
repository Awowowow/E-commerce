# E-Commerce Website (College Project)

A full-stack e-commerce website built with **React**, **Express**, and **SQLite**. It includes product browsing, cart, checkout, user authentication, order history, and a simple admin dashboard.

## Tech Stack
- **Frontend:** React + React Router + Vite
- **Backend:** Node.js + Express
- **Database:** SQLite (`better-sqlite3`)
- **Auth:** JWT + bcrypt

## Project Structure
```
/client   React frontend
/server   Express backend API + SQLite
```

## Features
- Home page with hero section and featured products
- Product list with search and category filter
- Product details with add-to-cart
- Shopping cart with quantity update/remove and total
- Checkout form (name, email, address) and order creation
- Register/Login with JWT authentication
- My Orders page for authenticated users
- Admin dashboard for adding/editing/deleting products
- Responsive navbar with cart item count badge

## Setup
1. Clone the repository and enter the folder.
2. Create your env file:
   - Copy `.env.example` to `.env`
   - Set `JWT_SECRET` and optional `PORT`
3. Install dependencies:
   ```bash
   npm install
   npm run install:all
   ```
4. Seed database with demo data:
   ```bash
   npm run seed
   ```
5. Run frontend + backend together:
   ```bash
   npm run dev
   ```

Frontend runs at `http://localhost:5173` and backend at `http://localhost:5000`.

## Default Seed Credentials
- **Admin:** `admin@example.com` / `admin123`
- **User:** `user@example.com` / `user123`

## API Overview
### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Products
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` (admin)
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)

### Orders
- `POST /api/orders` (authenticated user)
- `GET /api/orders` (authenticated user)
