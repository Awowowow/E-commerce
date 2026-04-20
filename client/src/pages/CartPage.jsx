import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();

  if (!items.length) {
    return (
      <div>
        <h2>Your Cart</h2>
        <p>Your cart is empty.</p>
        <Link to="/products">Browse products</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Your Cart</h2>
      <div className="list">
        {items.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div>
              <h4>{item.name}</h4>
              <p>${item.price.toFixed(2)}</p>
            </div>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(event) => updateQuantity(item.id, Number(event.target.value))}
            />
            <button type="button" onClick={() => removeItem(item.id)}>Remove</button>
          </div>
        ))}
      </div>
      <h3>Total: ${totalPrice.toFixed(2)}</h3>
      <Link to="/checkout" className="hero-button">Proceed to Checkout</Link>
    </div>
  );
};

export default CartPage;
