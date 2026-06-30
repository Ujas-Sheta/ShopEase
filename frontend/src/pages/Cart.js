import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartLoading } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return (
    <div className="page-content" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>🛒</div>
        <div style={{ fontWeight: 800, fontSize: 20, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Your Cart</div>
        <div style={{ color: 'var(--gray-400)', marginBottom: 24, fontSize: 13 }}>Login to see your cart</div>
        <Link to="/login" className="btn-primary">Login</Link>
      </div>
    </div>
  );

  const items = cart?.items || [];
  const subtotal = items.reduce((s, i) => s + (i.product?.price || 0) * i.quantity, 0);

  if (cartLoading) return <div className="loading-wrap"><div className="spinner"></div></div>;

  if (items.length === 0) return (
    <div className="page-content" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
        <div style={{ fontWeight: 800, fontSize: 22, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Your Cart is Empty</div>
        <div style={{ color: 'var(--gray-400)', marginBottom: 28, fontSize: 13 }}>Looks like you haven't added anything yet.</div>
        <Link to="/products" className="btn-primary">Shop Now</Link>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh' }}>
      <div className="page-content">
        <div className="breadcrumb">
          <Link to="/">Home</Link><span className="breadcrumb-sep">›</span><span>Cart</span>
        </div>
        <h1 style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 28 }}>
          Your Cart <span style={{ color: 'var(--gray-400)', fontSize: 14, fontWeight: 400, letterSpacing: 0 }}>({items.length} item{items.length !== 1 ? 's' : ''})</span>
        </h1>

        <div className="cart-layout">
          <div>
            {items.map(item => {
              const p = item.product;
              if (!p) return null;
              return (
                <div key={p._id} style={{ display: 'flex', gap: 'clamp(12px, 3vw, 20px)', padding: '20px 0', borderBottom: '1px solid var(--gray-200)', alignItems: 'flex-start' }}>
                  <Link to={`/products/${p._id}`} style={{ flexShrink: 0 }}>
                    <img src={p.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=160'} alt={p.name}
                      style={{ width: 'clamp(72px, 12vw, 88px)', height: 'clamp(88px, 15vw, 108px)', objectFit: 'cover', background: 'var(--gray-100)' }}
                      onError={e => e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=160'} />
                  </Link>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gray-400)', marginBottom: 4 }}>{p.category}</div>
                    <Link to={`/products/${p._id}`}>
                      <div style={{ fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.3, marginBottom: 8, lineHeight: 1.3 }}>{p.name}</div>
                    </Link>
                    <div style={{ fontSize: 16, fontWeight: 900, marginBottom: 12 }}>₹{p.price.toLocaleString('en-IN')}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--black)' }}>
                        <button onClick={() => item.quantity > 1 ? updateQuantity(p._id, item.quantity - 1) : removeFromCart(p._id)}
                          style={{ width: 34, height: 34, border: 'none', background: 'none', fontSize: 18, cursor: 'pointer', fontWeight: 300 }}>−</button>
                        <span style={{ width: 34, textAlign: 'center', fontWeight: 800, fontSize: 14, borderLeft: '1.5px solid var(--black)', borderRight: '1.5px solid var(--black)' }}>{item.quantity}</span>
                        <button onClick={() => updateQuantity(p._id, item.quantity + 1)}
                          style={{ width: 34, height: 34, border: 'none', background: 'none', fontSize: 18, cursor: 'pointer', fontWeight: 300 }}>+</button>
                      </div>
                      <button onClick={() => removeFromCart(p._id)}
                        style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--gray-400)', border: 'none', background: 'none', cursor: 'pointer', padding: 0, borderBottom: '1px solid var(--gray-300)' }}>
                        Remove
                      </button>
                    </div>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 900, whiteSpace: 'nowrap', flexShrink: 0 }}>
                    ₹{(p.price * item.quantity).toLocaleString('en-IN')}
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            <div style={{ border: '1.5px solid var(--black)', padding: 'clamp(16px, 3vw, 24px)', position: 'sticky', top: 90 }}>
              <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20, paddingBottom: 14, borderBottom: '1px solid var(--gray-200)' }}>Order Summary</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13 }}>
                <span style={{ color: 'var(--gray-600)' }}>Subtotal ({items.length} items)</span>
                <span style={{ fontWeight: 700 }}>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13 }}>
                <span style={{ color: 'var(--gray-600)' }}>Shipping</span>
                <span style={{ fontWeight: 700, color: 'var(--green)' }}>Free</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13 }}>
                <span style={{ color: 'var(--gray-600)' }}>Payment</span>
                <span style={{ fontWeight: 700 }}>Cash on Delivery</span>
              </div>
              <div style={{ borderTop: '1.5px solid var(--black)', paddingTop: 14, marginTop: 14, display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <span style={{ fontWeight: 900, fontSize: 15, textTransform: 'uppercase', letterSpacing: 0.5 }}>Total</span>
                <span style={{ fontWeight: 900, fontSize: 20 }}>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <button onClick={() => navigate('/checkout')} style={{ width: '100%', background: 'var(--black)', color: 'var(--white)', border: 'none', padding: '15px', fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', cursor: 'pointer', marginBottom: 12 }}>
                Proceed to Checkout
              </button>
              <Link to="/products" style={{ display: 'block', textAlign: 'center', fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--gray-400)' }}>
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
