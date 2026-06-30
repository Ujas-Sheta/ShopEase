import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ street: '', city: '', state: '', pincode: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const items = cart?.items || [];
  const subtotal = items.reduce((s, i) => s + (i.product?.price || 0) * i.quantity, 0);

  if (!user) { navigate('/login'); return null; }

  if (items.length === 0) return (
    <div className="page-content" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 52, marginBottom: 14 }}>🛒</div>
        <div style={{ fontWeight: 800, fontSize: 18, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Cart is Empty</div>
        <Link to="/products" className="btn-primary">Shop Now</Link>
      </div>
    </div>
  );

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await API.post('/orders', { shippingAddress: form, paymentMethod: 'COD' });
      await clearCart();
      navigate('/orders', { state: { success: true } });
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <div className="page-content">
        <div className="breadcrumb">
          <Link to="/">Home</Link><span className="breadcrumb-sep">›</span>
          <Link to="/cart">Cart</Link><span className="breadcrumb-sep">›</span>
          <span>Checkout</span>
        </div>
        <h1 style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 28 }}>Checkout</h1>

        <div className="checkout-grid">
          <form onSubmit={handleSubmit}>
            <div style={{ border: '1px solid var(--gray-200)', padding: 'clamp(16px, 4vw, 28px)', marginBottom: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20 }}>Shipping Address</div>
              {error && <div className="alert alert-error" style={{ marginBottom: 16 }}>{error}</div>}
              <div className="form-group">
                <label className="form-label">Street Address *</label>
                <input className="form-input" value={form.street} onChange={e => set('street', e.target.value)} placeholder="123 Main Street, Apt 4B" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input className="form-input" value={form.city} onChange={e => set('city', e.target.value)} placeholder="Mumbai" required />
                </div>
                <div className="form-group">
                  <label className="form-label">State *</label>
                  <input className="form-input" value={form.state} onChange={e => set('state', e.target.value)} placeholder="Maharashtra" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Pincode *</label>
                  <input className="form-input" value={form.pincode} onChange={e => set('pincode', e.target.value)} placeholder="400001" required pattern="[0-9]{6}" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone *</label>
                  <input className="form-input" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="9876543210" required />
                </div>
              </div>
            </div>

            <div style={{ border: '1px solid var(--gray-200)', padding: '18px 20px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 44, height: 44, background: 'var(--black)', color: 'var(--white)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>💵</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.3 }}>Cash on Delivery</div>
                <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>Pay when your order arrives</div>
              </div>
              <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--black)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--white)' }} />
              </div>
            </div>

            <button type="submit" disabled={loading} style={{ width: '100%', background: 'var(--black)', color: 'var(--white)', border: 'none', padding: '16px', fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', cursor: loading ? 'wait' : 'pointer', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>

          <div style={{ border: '1.5px solid var(--black)', padding: 'clamp(16px, 3vw, 24px)', position: 'sticky', top: 90 }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16, paddingBottom: 14, borderBottom: '1px solid var(--gray-200)' }}>Order Summary</div>
            {items.map(item => {
              const p = item.product;
              if (!p) return null;
              return (
                <div key={p._id} style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'center' }}>
                  <img src={p.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60'} alt={p.name}
                    style={{ width: 44, height: 52, objectFit: 'cover', background: 'var(--gray-100)', flexShrink: 0 }}
                    onError={e => e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60'} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.2, lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>Qty {item.quantity}</div>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 13, flexShrink: 0 }}>₹{(p.price * item.quantity).toLocaleString('en-IN')}</div>
                </div>
              );
            })}
            <div style={{ borderTop: '1px solid var(--gray-200)', marginTop: 12, paddingTop: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 8 }}>
                <span style={{ color: 'var(--gray-600)' }}>Subtotal</span>
                <span style={{ fontWeight: 700 }}>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 14 }}>
                <span style={{ color: 'var(--gray-600)' }}>Shipping</span>
                <span style={{ fontWeight: 700, color: 'var(--green)' }}>Free</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1.5px solid var(--black)', paddingTop: 12 }}>
                <span style={{ fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.5 }}>Total</span>
                <span style={{ fontWeight: 900, fontSize: 18 }}>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
