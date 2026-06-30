import React, { useEffect, useState } from 'react';
import API from '../../api/axios';
import AdminNav from '../../components/AdminNav';

const CATEGORIES = ['Electronics', 'Fashion', 'Home & Living', 'Sports', 'Books', 'Beauty', 'Toys', 'Food', 'Other'];
const EMPTY = { name: '', description: '', price: '', stock: '', category: 'Electronics', image: '' };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  const load = () => {
    setLoading(true);
    API.get('/products/mine').then(({ data }) => setProducts(data.products || [])).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const openAdd = () => { setEditing(null); setForm(EMPTY); setError(''); setShowModal(true); };
  const openEdit = p => { setEditing(p._id); setForm({ name: p.name, description: p.description, price: p.price, stock: p.stock, category: p.category, image: p.image || '' }); setError(''); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditing(null); setError(''); };
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const save = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };
      if (editing) await API.put(`/products/${editing}`, payload);
      else await API.post('/products', payload);
      closeModal();
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await API.delete(`/products/${deleteId}`);
      setDeleteId(null);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
      setDeleteId(null);
    }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-wrapper">
      <AdminNav active="products" />
      <div className="admin-main">
        <div className="admin-topbar">
          <h1 className="admin-page-title">Products ({filtered.length})</h1>
          <button className="btn-admin-primary" onClick={openAdd}>+ Add Product</button>
        </div>

        <div style={{ marginBottom: 18 }}>
          <input className="form-input" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 340 }} />
        </div>

        {loading ? (
          <div className="loading-wrap"><div className="spinner"></div></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <div className="empty-title">No Products Yet</div>
            <button className="btn-primary" onClick={openAdd}>Add Your First Product</button>
          </div>
        ) : (
          <div className="admin-section">
            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead><tr><th>Image</th><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p._id}>
                      <td>
                        <img src={p.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80'} alt={p.name}
                          style={{ width: 48, height: 58, objectFit: 'cover', background: 'var(--gray-100)' }}
                          onError={e => e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80'} />
                      </td>
                      <td>
                        <div style={{ fontWeight: 700, maxWidth: 200, fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.2 }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.description}</div>
                      </td>
                      <td><span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--gray-600)', border: '1px solid var(--gray-200)', padding: '2px 8px' }}>{p.category}</span></td>
                      <td style={{ fontWeight: 800 }}>₹{p.price.toLocaleString('en-IN')}</td>
                      <td style={{ fontWeight: 700, color: p.stock > 0 ? 'var(--green)' : 'var(--red)' }}>{p.stock > 0 ? p.stock : 'Out'}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button className="btn-admin-edit" onClick={() => openEdit(p)}>Edit</button>
                          <button className="btn-admin-delete" onClick={() => setDeleteId(p._id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{editing ? 'Edit Product' : 'Add New Product'}</div>
              <button className="modal-close" onClick={closeModal}>✕</button>
            </div>
            <form onSubmit={save} className="modal-body">
              {error && <div className="alert alert-error" style={{ marginBottom: 16 }}>{error}</div>}
              <div className="form-group">
                <label className="form-label">Product Name *</label>
                <input className="form-input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Samsung Galaxy S24" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select className="form-input" value={form.category} onChange={e => set('category', e.target.value)}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Price (₹) *</label>
                  <input className="form-input" type="number" min="0" value={form.price} onChange={e => set('price', e.target.value)} placeholder="9999" required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Stock Quantity *</label>
                <input className="form-input" type="number" min="0" value={form.stock} onChange={e => set('stock', e.target.value)} placeholder="50" required />
              </div>
              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input className="form-input" value={form.image} onChange={e => set('image', e.target.value)} placeholder="https://..." />
                {form.image && <img src={form.image} alt="preview" style={{ width: 72, height: 88, objectFit: 'cover', marginTop: 8 }} onError={e => e.target.style.display = 'none'} />}
              </div>
              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea className="form-input" rows={3} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Describe the product..." required style={{ resize: 'vertical' }} />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-admin-cancel" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn-admin-primary" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Add Product'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="modal-overlay">
          <div className="modal-box" style={{ maxWidth: 360 }}>
            <div className="modal-header"><div className="modal-title">Delete Product</div></div>
            <div className="modal-body">
              <p style={{ marginBottom: 20, color: 'var(--gray-600)', fontSize: 13 }}>This cannot be undone. Are you sure?</p>
              <div className="modal-footer">
                <button className="btn-admin-cancel" onClick={() => setDeleteId(null)}>Cancel</button>
                <button className="btn-admin-delete" onClick={confirmDelete} style={{ padding: '9px 22px' }}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
