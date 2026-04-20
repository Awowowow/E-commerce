import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../api';
import ProductCard from '../components/ProductCard';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (category) params.set('category', category);

    apiRequest(`/products${params.toString() ? `?${params.toString()}` : ''}`)
      .then((result) => {
        setProducts(result);
        setError('');
      })
      .catch((err) => setError(err.message));
  }, [search, category]);

  const categories = useMemo(() => [...new Set(products.map((product) => product.category))], [products]);

  return (
    <div>
      <h2>All Products</h2>
      <div className="filters">
        <input
          placeholder="Search products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
