const express = require('express');
const db = require('../db');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', (req, res) => {
  const { search, category } = req.query;
  const where = [];
  const params = [];

  if (search) {
    where.push('(name LIKE ? OR description LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }

  if (category) {
    where.push('category = ?');
    params.push(category);
  }

  const query = `SELECT * FROM products ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY id DESC`;
  const products = db.prepare(query).all(...params);
  res.json(products);
});

router.get('/:id', (req, res) => {
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  return res.json(product);
});

router.post('/', authenticate, requireAdmin, (req, res) => {
  const { name, description, price, image, category, stock } = req.body;
  if (!name || !description || price === undefined || !image || !category || stock === undefined) {
    return res.status(400).json({ message: 'All product fields are required' });
  }

  const info = db
    .prepare(
      'INSERT INTO products (name, description, price, image, category, stock) VALUES (?, ?, ?, ?, ?, ?)'
    )
    .run(name, description, Number(price), image, category, Number(stock));

  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(info.lastInsertRowid);
  return res.status(201).json(product);
});

router.put('/:id', authenticate, requireAdmin, (req, res) => {
  const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!existing) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const { name, description, price, image, category, stock } = req.body;
  db.prepare(
    `UPDATE products
     SET name = ?, description = ?, price = ?, image = ?, category = ?, stock = ?
     WHERE id = ?`
  ).run(
    name ?? existing.name,
    description ?? existing.description,
    price !== undefined ? Number(price) : existing.price,
    image ?? existing.image,
    category ?? existing.category,
    stock !== undefined ? Number(stock) : existing.stock,
    req.params.id
  );

  const updated = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  return res.json(updated);
});

router.delete('/:id', authenticate, requireAdmin, (req, res) => {
  const info = db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
  if (!info.changes) {
    return res.status(404).json({ message: 'Product not found' });
  }
  return res.json({ message: 'Product deleted' });
});

module.exports = router;
