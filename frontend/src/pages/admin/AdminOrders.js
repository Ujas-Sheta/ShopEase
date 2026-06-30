import React, { useEffect, useState } from 'react';
import API from '../../api/axios';
import AdminNav from '../../components/AdminNav';

const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
const S_COLOR = { pending:'#92400e', processing:'#1e40af', shipped:'#5b21b6', delivered:'#065f46', cancelled:'#991b1b' };
const S_BG = { pending:'#fef3c7', processing:'#dbeafe', shipped:'#ede9fe', delivered:'#d1fae5', cancelled:'#fee2e2' };

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [updating, setUpdating] = useState(null);

  const load = () => {
    setLoading(true);
    API.get('/orders/admin').then(({ data }) => setOrders(data)).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const updateStatus = async (orderId, status) => {
    setUpdating(orderId);
    try {
      await API.put(`/orders/${orderId}/status`, { status });
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    } finally {
      setUpdating(null);
    }
  };

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  return (
    <div className="admin-wrapper">
      <AdminNav active="orders" />
      <div className="admin-main">
        <div className="admin-topbar">
          <h1 className="admin-page-title">Orders ({filtered.length})</h1>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          {['all', ...STATUSES].map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{
              padding: '7px 14px',
              border: '1.5px solid',
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              cursor: 'pointer',
              borderColor: filter === s ? 'var(--black)' : 'var(--gray-200)',
              background: filter === s ? 'var(--black)' : 'var(--white)',
              color: filter === s ? 'var(--white)' : 'var(--gray-600)',
            }}>
              {s} ({s === 'all' ? orders.length : orders.filter(o => o.status === s).length})
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-wrap"><div className="spinner"></div></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state"><div className="empty-icon">🛒</div><div className="empty-title">No Orders Found</div></div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filtered.map(order => (
              <div key={order._id} style={{ border: '1px solid var(--gray-200)', background: 'var(--white)' }}>
                <div style={{ padding: '12px 18px', background: 'var(--gray-50)', borderBottom: '1px solid var(--gray-200)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                  <div style={{ display: 'flex', gap: 'clamp(14px, 3vw, 28px)', flexWrap: 'wrap', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gray-400)' }}>Order</div>
                      <div style={{ fontSize: 12, fontWeight: 800 }}>#{order._id.slice(-8).toUpperCase()}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gray-400)' }}>Customer</div>
                      <div style={{ fontSize: 12, fontWeight: 700 }}>{order.user?.name || '—'}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gray-400)' }}>Total</div>
                      <div style={{ fontSize: 14, fontWeight: 900 }}>₹{order.totalAmount.toLocaleString('en-IN')}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gray-400)' }}>Date</div>
                      <div style={{ fontSize: 11 }}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ background: S_BG[order.status] || '#f5f5f5', color: S_COLOR[order.status] || '#555', padding: '4px 12px', fontSize: 9, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase' }}>{order.status}</span>
                    <select value={order.status} onChange={e => updateStatus(order._id, e.target.value)} disabled={updating === order._id}
                      style={{ padding: '6px 10px', border: '1.5px solid var(--black)', fontSize: 10, fontWeight: 700, cursor: 'pointer', background: 'var(--white)', textTransform: 'uppercase' }}>
                      {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {order.items.map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                      <img src={item.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60'} alt={item.name}
                        style={{ width: 44, height: 54, objectFit: 'cover', background: 'var(--gray-100)', flexShrink: 0 }}
                        onError={e => e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60'} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}</div>
                      </div>
                      <div style={{ fontWeight: 800, fontSize: 13, flexShrink: 0 }}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
                    </div>
                  ))}
                  <div style={{ borderTop: '1px solid var(--gray-100)', paddingTop: 10, fontSize: 11, color: 'var(--gray-400)' }}>
                    📍 {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} – {order.shippingAddress.pincode} &nbsp;·&nbsp; 📞 {order.shippingAddress.phone}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
