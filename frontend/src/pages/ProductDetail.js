import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../api/axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

function fakeRating(id) {
  const h = id ? id.charCodeAt(id.length - 1) : 0;
  return Math.round((4.1 + (h % 10) * 0.08) * 10) / 10;
}
function fakeReviews(id) {
  const h = id ? id.charCodeAt(0) + id.charCodeAt(id.length - 1) : 0;
  return ((h % 900) + 100) * 12;
}
function discountPct(price) {
  const pcts = [5, 8, 10, 12, 15, 18, 20, 22, 25];
  return pcts[Math.floor(price % pcts.length)];
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart, cart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');
  const [msgType, setMsgType] = useState('success');

  const cartQty = cart?.items?.find(i => i.product?._id === id)?.quantity || 0;

  useEffect(() => {
    API.get(`/products/${id}`)
      .then(({ data }) => setProduct(data))
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));

    const interval = setInterval(() => {
      API.get(`/products/${id}`)
        .then(({ data }) => setProduct(data))
        .catch(() => {});
    }, 10000);

    return () => clearInterval(interval);
  }, [id, navigate]);

  if (loading) return <div className="loading-wrap"><div className="spinner"></div></div>;
  if (!product) return null;

  const rating = fakeRating(product._id);
  const reviews = fakeReviews(product._id);
  const disc = discountPct(product.price);
  const original = Math.round(product.price / (1 - disc / 100));
  const savings = original - product.price;
  const available = product.stock - cartQty;

  const handleAddToCart = async () => {
    if (!user) { navigate('/login'); return; }
    setAdding(true);
    const res = await addToCart(product._id, quantity);
    const ok = res?.success !== false;
    setMsgType(ok ? 'success' : 'error');
    setMessage(ok ? `✓ Added ${quantity} item${quantity > 1 ? 's' : ''} to cart` : (res.message || 'Failed to add'));
    setTimeout(() => setMessage(''), 3000);
    setAdding(false);
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <div className="page-content">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span className="breadcrumb-sep">›</span>
          <Link to="/products">Products</Link>
          <span className="breadcrumb-sep">›</span>
          <Link to={`/products?category=${encodeURIComponent(product.category)}`}>{product.category}</Link>
          <span className="breadcrumb-sep">›</span>
          <span style={{ color: 'var(--gray-400)' }}>{product.name}</span>
        </div>

        <div className="detail-page">
          <div className="detail-images-col">
            <div className="detail-main-img">
              <img
                src={product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'}
                alt={product.name}
                onError={e => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'; }}
              />
              {product.stock === 0 && (
                <div style={{ position: 'absolute', top: 16, left: 16, background: 'var(--black)', color: 'var(--white)', fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', padding: '5px 12px' }}>
                  Sold Out
                </div>
              )}
            </div>
          </div>

          <div>
            <div style={{ borderBottom: '1px solid var(--gray-200)', paddingBottom: 20, marginBottom: 20 }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gray-400)', marginBottom: 8 }}>{product.category}</div>
              <h1 style={{ fontSize: 'clamp(18px, 3vw, 26px)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.5, lineHeight: 1.2, marginBottom: 14 }}>{product.name}</h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ background: 'var(--black)', color: 'var(--white)', padding: '3px 10px', fontSize: 12, fontWeight: 700 }}>★ {rating}</span>
                <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>{reviews.toLocaleString()} ratings</span>
              </div>
            </div>

            <div style={{ borderBottom: '1px solid var(--gray-200)', paddingBottom: 20, marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: 'var(--gray-400)', marginBottom: 4 }}>M.R.P.: <s>₹{original.toLocaleString('en-IN')}</s></div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 'clamp(22px, 4vw, 30px)', fontWeight: 900 }}>₹{product.price.toLocaleString('en-IN')}</span>
                <span style={{ background: '#dcfce7', color: '#166534', fontSize: 11, fontWeight: 700, padding: '2px 8px' }}>{disc}% OFF</span>
              </div>
              <div style={{ color: '#166534', fontSize: 12, fontWeight: 600, marginTop: 4 }}>You save ₹{savings.toLocaleString('en-IN')} · Inclusive of all taxes</div>
            </div>

            <div style={{ borderBottom: '1px solid var(--gray-200)', paddingBottom: 18, marginBottom: 18, fontSize: 13 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 8 }}>
                <span style={{ fontWeight: 700, minWidth: 68, fontSize: 12 }}>Status</span>
                {available > 0
                  ? <span style={{ color: '#166534', fontWeight: 700 }}>✓ In Stock — {available} available{cartQty > 0 ? ` (${cartQty} in cart)` : ''}</span>
                  : product.stock > 0
                  ? <span style={{ color: 'var(--red)', fontWeight: 700 }}>All stock is in your cart</span>
                  : <span style={{ color: 'var(--red)', fontWeight: 700 }}>✗ Out of Stock</span>}
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <span style={{ fontWeight: 700, minWidth: 68, fontSize: 12 }}>Delivery</span>
                <span style={{ color: 'var(--gray-600)' }}>Free · 3–5 business days · Cash on Delivery</span>
              </div>
            </div>

            {available > 0 && user?.role !== 'admin' && (
              <div style={{ borderBottom: '1px solid var(--gray-200)', paddingBottom: 20, marginBottom: 20 }}>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 10 }}>Quantity</div>
                <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--black)', width: 'fit-content', marginBottom: 16 }}>
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    style={{ width: 42, height: 42, border: 'none', background: 'none', fontSize: 20, cursor: 'pointer' }}>−</button>
                  <span style={{ width: 42, textAlign: 'center', fontWeight: 800, fontSize: 15, borderLeft: '1.5px solid var(--black)', borderRight: '1.5px solid var(--black)' }}>{quantity}</span>
                  <button onClick={() => setQuantity(q => Math.min(available, q + 1))}
                    style={{ width: 42, height: 42, border: 'none', background: 'none', fontSize: 20, cursor: 'pointer' }}>+</button>
                </div>

                {message && <div className={`alert alert-${msgType}`} style={{ marginBottom: 12 }}>{message}</div>}

                <button onClick={handleAddToCart} disabled={adding}
                  style={{ width: '100%', maxWidth: 400, background: 'var(--black)', color: 'var(--white)', border: 'none', padding: '15px 24px', fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', cursor: adding ? 'wait' : 'pointer', opacity: adding ? 0.7 : 1 }}>
                  {adding ? 'Adding...' : 'Add to Cart'}
                </button>
              </div>
            )}

            {product.stock === 0 && (
              <div style={{ background: 'var(--gray-100)', padding: 20, textAlign: 'center', marginBottom: 20 }}>
                <div style={{ fontWeight: 800, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 }}>Out of Stock</div>
                <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>This product is currently unavailable</div>
              </div>
            )}

            {!user && (
              <button onClick={() => navigate('/login')}
                style={{ width: '100%', maxWidth: 400, background: 'var(--black)', color: 'var(--white)', border: 'none', padding: '15px 24px', fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', cursor: 'pointer', marginBottom: 20 }}>
                Login to Purchase
              </button>
            )}

            <div style={{ background: 'var(--gray-50)', padding: 20, marginBottom: 14 }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10 }}>About This Product</div>
              <p style={{ fontSize: 13, color: 'var(--gray-600)', lineHeight: 1.75, margin: 0 }}>{product.description}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
              {[
                { icon: '🚚', title: 'Free Delivery', sub: '3–5 business days' },
                { icon: '💵', title: 'Cash on Delivery', sub: 'Pay at your door' },
                { icon: '↩️', title: '7-Day Returns', sub: 'Hassle-free' },
                { icon: '🔒', title: 'Secure', sub: 'Safe transaction' },
              ].map((d, i) => (
                <div key={i} style={{ border: '1px solid var(--gray-200)', padding: 12, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 16, flexShrink: 0 }}>{d.icon}</span>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700 }}>{d.title}</div>
                    <div style={{ fontSize: 10, color: 'var(--gray-400)', marginTop: 2 }}>{d.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
