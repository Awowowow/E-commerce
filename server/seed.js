require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./src/db');

const products = [
  {
    name: 'Campus Backpack',
    description: 'Durable backpack with laptop sleeve for daily college use.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=600',
    category: 'Accessories',
    stock: 25
  },
  {
    name: 'Wireless Headphones',
    description: 'Comfortable over-ear headphones with great battery life.',
    price: 89.5,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
    category: 'Electronics',
    stock: 18
  },
  {
    name: 'Mechanical Keyboard',
    description: 'Compact mechanical keyboard with RGB backlight.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600',
    category: 'Electronics',
    stock: 14
  },
  {
    name: 'Smart Water Bottle',
    description: 'Insulated bottle that keeps drinks cold for 24 hours.',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600',
    category: 'Lifestyle',
    stock: 30
  },
  {
    name: 'Notebook Set',
    description: 'Set of 3 premium notebooks for notes and planning.',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=600',
    category: 'Stationery',
    stock: 40
  },
  {
    name: 'Desk Lamp',
    description: 'LED desk lamp with adjustable brightness modes.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600',
    category: 'Lifestyle',
    stock: 22
  },
  {
    name: 'Graphic T-Shirt',
    description: 'Soft cotton t-shirt with modern print design.',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
    category: 'Fashion',
    stock: 35
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight sneakers for everyday walking and workouts.',
    price: 74.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    category: 'Fashion',
    stock: 16
  },
  {
    name: 'Portable Charger',
    description: '10000mAh power bank with fast charging support.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600',
    category: 'Electronics',
    stock: 28
  }
];

const seed = async () => {
  db.exec('DELETE FROM order_items; DELETE FROM orders; DELETE FROM products; DELETE FROM users;');

  const adminPassword = await bcrypt.hash('admin123', 10);
  const userPassword = await bcrypt.hash('user123', 10);

  db.prepare('INSERT INTO users (name, email, password, isAdmin) VALUES (?, ?, ?, 1)').run(
    'Admin User',
    'admin@example.com',
    adminPassword
  );

  db.prepare('INSERT INTO users (name, email, password, isAdmin) VALUES (?, ?, ?, 0)').run(
    'Demo User',
    'user@example.com',
    userPassword
  );

  const stmt = db.prepare(
    'INSERT INTO products (name, description, price, image, category, stock) VALUES (?, ?, ?, ?, ?, ?)'
  );

  for (const product of products) {
    stmt.run(product.name, product.description, product.price, product.image, product.category, product.stock);
  }

  console.log('Seed completed successfully');
  console.log('Admin credentials: admin@example.com / admin123');
};

seed();
