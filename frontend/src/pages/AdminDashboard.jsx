import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

const API = 'http://localhost:5000/api';

const AdminDashboard = () => {
  const { token } = useContext(AuthContext);
  const config = { headers: { 'x-auth-token': token } };

  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);

  const [itemForm, setItemForm] = useState({ title: '', description: '', price: '' });
  const [editingItem, setEditingItem] = useState(null);
  const [catName, setCatName] = useState('');
  const [editingCat, setEditingCat] = useState(null);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    const [it, ct] = await Promise.all([
      axios.get(`${API}/items`),
      axios.get(`${API}/categories`)
    ]);
    setItems(it.data);
    setCategories(ct.data);
  };

  const saveItem = async (e) => {
    e.preventDefault();
    if (editingItem) {
      const res = await axios.put(`${API}/items/${editingItem}`, itemForm, config);
      setItems(items.map(i => (i._id === editingItem ? res.data : i)));
      setEditingItem(null);
    } else {
      const res = await axios.post(`${API}/items`, itemForm, config);
      setItems([res.data, ...items]);
    }
    setItemForm({ title: '', description: '', price: '' });
  };

  const deleteItem = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    await axios.delete(`${API}/items/${id}`, config);
    setItems(items.filter(i => i._id !== id));
  };

  const startEditItem = (item) => {
    setEditingItem(item._id);
    setItemForm({ title: item.title, description: item.description, price: item.price });
  };

  const saveCategory = async (e) => {
    e.preventDefault();
    if (editingCat) {
      const res = await axios.put(`${API}/categories/${editingCat}`, { name: catName }, config);
      setCategories(categories.map(c => (c._id === editingCat ? res.data : c)));
      setEditingCat(null);
    } else {
      const res = await axios.post(`${API}/categories`, { name: catName }, config);
      setCategories([res.data, ...categories]);
    }
    setCatName('');
  };

  const deleteCategory = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    await axios.delete(`${API}/categories/${id}`, config);
    setCategories(categories.filter(c => c._id !== id));
  };

  const startEditCat = (cat) => {
    setEditingCat(cat._id);
    setCatName(cat.name);
  };

  return (
    <>
      <Header />
      <main style={{ padding: '40px' }}>
        <h1 style={{ color: 'var(--primary)', marginBottom: '24px' }}>Admin Dashboard</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          <section className="card">
            <h2 style={{ color: 'var(--primary)', marginBottom: '14px' }}>Manage Items</h2>
            <form onSubmit={saveItem}>
              <input placeholder="Title" value={itemForm.title} onChange={e => setItemForm({ ...itemForm, title: e.target.value })} required />
              <input placeholder="Description" value={itemForm.description} onChange={e => setItemForm({ ...itemForm, description: e.target.value })} required />
              <input type="number" placeholder="Price" value={itemForm.price} onChange={e => setItemForm({ ...itemForm, price: e.target.value })} required />
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>{editingItem ? 'Update Item' : 'Add Item'}</button>
              {editingItem && <button type="button" onClick={() => { setEditingItem(null); setItemForm({ title: '', description: '', price: '' }); }}>Cancel Edit</button>}
            </form>
            <div style={{ marginTop: '20px' }}>
              {items.map(item => (
                <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid var(--secondary)' }}>
                  <div><strong>{item.title}</strong><p style={{ fontSize: '13px', color: '#777' }}>Rs. {item.price}</p></div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button onClick={() => startEditItem(item)}>Edit</button>
                    <button onClick={() => deleteItem(item._id)} className="btn-danger">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h2 style={{ color: 'var(--primary)', marginBottom: '14px' }}>Manage Categories</h2>
            <form onSubmit={saveCategory}>
              <input placeholder="Category Name" value={catName} onChange={e => setCatName(e.target.value)} required />
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>{editingCat ? 'Update Category' : 'Add Category'}</button>
              {editingCat && <button type="button" onClick={() => { setEditingCat(null); setCatName(''); }}>Cancel Edit</button>}
            </form>
            <div style={{ marginTop: '20px' }}>
              {categories.map(cat => (
                <div key={cat._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid var(--secondary)' }}>
                  <strong>{cat.name}</strong>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button onClick={() => startEditCat(cat)}>Edit</button>
                    <button onClick={() => deleteCategory(cat._id)} className="btn-danger">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default AdminDashboard;
