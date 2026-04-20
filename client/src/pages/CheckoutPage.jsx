import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const { items, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!token) {
      setError('Please login before checkout.');
      return;
    }
    if (!items.length) {
      setError('Cart is empty.');
      return;
    }

    try {
      await apiRequest('/orders', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          items: items.map((item) => ({ productId: item.id, quantity: item.quantity })),
          shippingName: form.name,
          shippingEmail: form.email,
          shippingAddress: form.address
        })
      });
      clearCart();
      setError('');
      setMessage('Order placed successfully!');
      setTimeout(() => navigate('/products'), 1200);
    } catch (err) {
      setMessage('');
      setError(err.message);
    }
  };

  return (
    <div className="form-wrap">
      <h2>Checkout</h2>
      <p>Total: ${totalPrice.toFixed(2)}</p>
      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Full Name"
          required
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          required
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
        />
        <textarea
          placeholder="Shipping Address"
          required
          value={form.address}
          onChange={(event) => setForm({ ...form, address: event.target.value })}
        />
        <button type="submit">Place Order</button>
      </form>
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default CheckoutPage;
