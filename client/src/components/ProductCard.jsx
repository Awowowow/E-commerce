import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <article className="card">
      <img src={product.image} alt={product.name} className="card-image" />
      <div className="card-body">
        <h3>{product.name}</h3>
        <p>{product.category}</p>
        <strong>${product.price.toFixed(2)}</strong>
        <div className="card-actions">
          <Link to={`/products/${product.id}`}>View</Link>
          <button type="button" onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
