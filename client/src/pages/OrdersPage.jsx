import React from 'react';
import { useEffect, useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';

const OrdersPage = () => {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) return;

    apiRequest('/orders', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(setOrders)
      .catch((err) => setError(err.message));
  }, [token]);

  if (!token) {
    return <p>Please login to view your orders.</p>;
  }

  return (
    <div>
      <h2>My Orders</h2>
      {error && <p className="error">{error}</p>}
      <div className="list">
        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <h4>Order #{order.id}</h4>
            <p>Status: {order.status}</p>
            <p>Total: ${order.totalPrice.toFixed(2)}</p>
            <p>Placed: {new Date(order.createdAt).toLocaleString()}</p>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>{item.productName} x {item.quantity}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
