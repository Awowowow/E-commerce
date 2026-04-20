import React from 'react';
import { useEffect, useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from '../context/AuthContext';

const emptyForm = {
  name: '',
  description: '',
  price: '',
  image: '',
  category: '',
  stock: ''
};

const AdminPage = () => {
  const { token, user } = useAuth();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const loadProducts = () => {
    apiRequest('/products')
      .then(setProducts)
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  if (!user?.isAdmin) {
    return <p className="error">Admin access only.</p>;
  }

  const submit = async (event) => {
    event.preventDefault();

    try {
      const url = editingId ? `/products/${editingId}` : '/products';
      const method = editingId ? 'PUT' : 'POST';
      await apiRequest(url, {
        method,
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          stock: Number(form.stock)
        })
      });
      setForm(emptyForm);
      setEditingId(null);
      setError('');
      loadProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const editProduct = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      description: product.description,
      price: String(product.price),
      image: product.image,
      category: product.category,
      stock: String(product.stock)
    });
  };

  const deleteProduct = async (id) => {
    try {
      await apiRequest(`/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      loadProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <form onSubmit={submit} className="form">
        <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <textarea required placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input required type="number" step="0.01" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input required placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        <input required placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input required type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
        <button type="submit">{editingId ? 'Update Product' : 'Add Product'}</button>
      </form>
      {error && <p className="error">{error}</p>}
      <div className="list">
        {products.map((product) => (
          <div className="admin-row" key={product.id}>
            <span>{product.name}</span>
            <div>
              <button type="button" onClick={() => editProduct(product)}>Edit</button>
              <button type="button" onClick={() => deleteProduct(product.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPage;
