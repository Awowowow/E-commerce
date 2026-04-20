const express = require('express');
const db = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticate, (req, res) => {
  const { items, shippingName, shippingEmail, shippingAddress } = req.body;

  if (!Array.isArray(items) || !items.length || !shippingName || !shippingEmail || !shippingAddress) {
    return res.status(400).json({ message: 'Items and shipping information are required' });
  }

  const createOrder = db.transaction(() => {
    let totalPrice = 0;
    const productsById = new Map();
    const normalizedItems = items.map((item) => ({
      productId: Number(item.productId),
      quantity: Number(item.quantity)
    }));

    for (const item of normalizedItems) {
      if (!item.productId || !item.quantity || item.quantity <= 0) {
        throw new Error('Invalid order items');
      }

      const product = db.prepare('SELECT id, price, stock FROM products WHERE id = ?').get(item.productId);
      if (!product) {
        throw new Error('Product not found');
      }
      if (item.quantity > product.stock) {
        throw new Error('Insufficient stock');
      }

      productsById.set(item.productId, product);
      totalPrice += product.price * item.quantity;
    }

    const orderInfo = db
      .prepare(
        `INSERT INTO orders (userId, totalPrice, shippingName, shippingEmail, shippingAddress, status)
         VALUES (?, ?, ?, ?, ?, 'Pending')`
      )
      .run(req.user.id, totalPrice, shippingName, shippingEmail, shippingAddress);

    for (const item of normalizedItems) {
      const product = productsById.get(item.productId);
      db.prepare('INSERT INTO order_items (orderId, productId, quantity, price) VALUES (?, ?, ?, ?)').run(
        orderInfo.lastInsertRowid,
        item.productId,
        item.quantity,
        product.price
      );
      db.prepare('UPDATE products SET stock = ? WHERE id = ?').run(product.stock - item.quantity, item.productId);
    }

    return db.prepare('SELECT * FROM orders WHERE id = ?').get(orderInfo.lastInsertRowid);
  });

  try {
    const order = createOrder();
    return res.status(201).json(order);
  } catch (error) {
    const status = ['Product not found', 'Insufficient stock', 'Invalid order items'].includes(error.message)
      ? 400
      : 500;
    return res.status(status).json({ message: error.message || 'Failed to create order' });
  }
});

router.get('/', authenticate, (req, res) => {
  const orders = db
    .prepare('SELECT * FROM orders WHERE userId = ? ORDER BY datetime(createdAt) DESC')
    .all(req.user.id);

  const itemsQuery = db.prepare(
    `SELECT oi.*, p.name AS productName, p.image AS productImage
     FROM order_items oi
     JOIN products p ON p.id = oi.productId
     WHERE oi.orderId = ?`
  );

  const response = orders.map((order) => ({
    ...order,
    items: itemsQuery.all(order.id)
  }));

  return res.json(response);
});

module.exports = router;
