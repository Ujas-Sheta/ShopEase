import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const STATUS_COLOR = { pending:'#92400e', processing:'#1e40af', shipped:'#5b21b6', delivered:'#065f46', cancelled:'#991b1b' };
const STATUS_BG = { pending:'#fef3c7', processing:'#dbeafe', shipped:'#ede9fe', delivered:'#d1fae5', cancelled:'#fee2e2' };
const STATUS_ICON = { pending:'🕐', processing:'⚙️', shipped:'🚚', delivered:'✅', cancelled:'❌' };

export default function Orders() {
  const { user } = useAuth();
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const justOrdered = location.state?.success;

  useEffect(() => {
    API.get('/orders/my')
      .then(({ data }) => setOrders(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (!user) return (
    <div className="page-content" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 52, marginBottom: 14 }}>📦</div>
        <div style={{ fontWeight: 800, fontSize: 18, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Please Login</div>
        <Link to="/login" className="btn-primary">Login</Link>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh' }}>
      <div className="page-content">
        <div className="breadcrumb">
          <Link to="/">Home</Link><span className="breadcrumb-sep">›</span><span>My Orders</span>
        </div>
        <h1 style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 28 }}>My Orders</h1>

        {justOrdered && (
          <div style={{ background: '#d1fae5', borderLeft: '3px solid var(--green)', padding: '14px 20px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 20 }}>✅</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>Order Placed Successfully!</div>
              <div style={{ fontSize: 12, color: '#065f46', marginTop: 2 }}>Cash on Delivery — pay when it arrives at your door.</div>
            </div>
          </div>
        )}

        {loading ? (
          <div className="loading-wrap"><div className="spinner"></div></div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <div className="empty-title">No Orders Yet</div>
            <div className="empty-sub">Start shopping and your orders will appear here</div>
            <Link to="/products" className="btn-primary">Shop Now</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {orders.map(order => (
              <div key={order._id} style={{ border: '1px solid var(--gray-200)' }}>
                <div style={{ padding: '14px 20px', background: 'var(--gray-50)', borderBottom: '1px solid var(--gray-200)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                  <div style={{ display: 'flex', gap: 'clamp(16px, 4vw, 32px)', flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gray-400)', marginBottom: 2 }}>Order ID</div>
                      <div style={{ fontSize: 12, fontWeight: 800 }}>#{order._id.slice(-8).toUpperCase()}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gray-400)', marginBottom: 2 }}>Placed</div>
                      <div style={{ fontSize: 12, fontWeight: 600 }}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gray-400)', marginBottom: 2 }}>Total</div>
                      <div style={{ fontSize: 14, fontWeight: 900 }}>₹{order.totalAmount.toLocaleString('en-IN')}</div>
                    </div>
                  </div>
                  <span style={{ background: STATUS_BG[order.status] || '#f5f5f5', color: STATUS_COLOR[order.status] || '#555', padding: '5px 14px', fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase' }}>
                    {STATUS_ICON[order.status]} {order.status}
                  </span>
                </div>

                <div style={{ padding: '16px 20px' }}>
                  {order.items.map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'center', paddingBottom: i < order.items.length - 1 ? 14 : 0, marginBottom: i < order.items.length - 1 ? 14 : 0, borderBottom: i < order.items.length - 1 ? '1px solid var(--gray-100)' : 'none' }}>
                      <img src={item.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80'} alt={item.name}
                        style={{ width: 52, height: 64, objectFit: 'cover', background: 'var(--gray-100)', flexShrink: 0 }}
                        onError={e => e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=80'} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.3, lineHeight: 1.3, marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}</div>
                      </div>
                      <div style={{ fontWeight: 800, fontSize: 13, flexShrink: 0 }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
                    </div>
                  ))}
                </div>

                <div style={{ padding: '10px 20px', borderTop: '1px solid var(--gray-200)', background: 'var(--gray-50)', fontSize: 11, color: 'var(--gray-500)', display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                  <span><strong>Deliver to:</strong> {order.shippingAddress.street}, {order.shippingAddress.city} - {order.shippingAddress.pincode}</span>
                  <span><strong>Payment:</strong> Cash on Delivery</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
