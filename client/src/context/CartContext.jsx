import React from 'react';
import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

const storedCart = localStorage.getItem('cartItems');
const initialCart = storedCart ? JSON.parse(storedCart) : [];

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(initialCart);

  const persist = useCallback((nextItems) => {
    setItems(nextItems);
    localStorage.setItem('cartItems', JSON.stringify(nextItems));
  }, []);

  const addToCart = useCallback(
    (product) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        persist(items.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)));
        return;
      }
      persist([...items, { ...product, quantity: 1 }]);
    },
    [items, persist]
  );

  const updateQuantity = useCallback(
    (id, quantity) => {
      if (quantity <= 0) {
        persist(items.filter((item) => item.id !== id));
        return;
      }
      persist(items.map((item) => (item.id === id ? { ...item, quantity } : item)));
    },
    [items, persist]
  );

  const removeItem = useCallback(
    (id) => {
      persist(items.filter((item) => item.id !== id));
    },
    [items, persist]
  );

  const clearCart = useCallback(() => {
    persist([]);
  }, [persist]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = useMemo(
    () => ({ items, addToCart, updateQuantity, removeItem, clearCart, totalItems, totalPrice }),
    [items, addToCart, updateQuantity, removeItem, clearCart, totalItems, totalPrice]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
