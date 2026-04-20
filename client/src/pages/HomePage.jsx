import React from 'react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    apiRequest('/products')
      .then((products) => setFeatured(products.slice(0, 4)))
      .catch(() => setFeatured([]));
  }, []);

  return (
    <div>
      <section className="hero">
        <h1>Welcome to Campus Store</h1>
        <p>Your one-stop shop for college essentials and lifestyle products.</p>
        <Link to="/products" className="hero-button">Shop Now</Link>
      </section>

      <section>
        <h2>Featured Products</h2>
        <div className="grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
