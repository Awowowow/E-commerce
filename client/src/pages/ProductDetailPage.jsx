import React from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiRequest } from '../api';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest(`/products/${id}`)
      .then((result) => {
        setProduct(result);
        setError('');
      })
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!product) return <p>Loading product...</p>;

  return (
    <section className="detail">
      <img src={product.image} alt={product.name} />
      <div>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Stock:</strong> {product.stock}</p>
        <h3>${product.price.toFixed(2)}</h3>
        <button type="button" onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </section>
  );
};

export default ProductDetailPage;
