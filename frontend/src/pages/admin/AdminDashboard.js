import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import AdminNav from '../../components/AdminNav';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, orders: 0, users: 0, revenue: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      API.get('/products/mine'),
      API.get('/orders/admin'),
      API.get('/admin/users'),
    ]).then(([prodRes, orderRes, userRes]) => {
      const orders = orderRes.data;
      const revenue = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.totalAmount, 0);
      setStats({ products: prodRes.data.total || 0, orders: orders.length, users: userRes.data.length, revenue });
      setRecentOrders(orders.slice(0, 5));
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const sColor = s => ({ pending:'#92400e', processing:'#1e40af', shipped:'#5b21b6', delivered:'#065f46', cancelled:'#991b1b' }[s] || '#555');
  const sBg = s => ({ pending:'#fef3c7', processing:'#dbeafe', shipped:'#ede9fe', delivered:'#d1fae5', cancelled:'#fee2e2' }[s] || '#f5f5f5');

  return (
    <div className="admin-wrapper">
      <AdminNav active="dashboard" />
      <div className="admin-main">
        <div className="admin-topbar">
          <h1 className="admin-page-title">Dashboard</h1>
          <Link to="/admin/products" className="btn-admin-primary">+ Add Product</Link>
        </div>

        {loading ? (
          <div className="loading-wrap"><div className="spinner"></div></div>
        ) : (
          <>
            <div className="admin-stats-grid">
              {[
                { icon: '📦', val: stats.products, label: 'My Products', to: '/admin/products' },
                { icon: '🛒', val: stats.orders, label: 'My Orders', to: '/admin/orders' },
                { icon: '👥', val: stats.users, label: 'Users', to: '/admin/users' },
                { icon: '💰', val: `₹${stats.revenue.toLocaleString('en-IN')}`, label: 'Revenue', to: null },
              ].map((s, i) => (
                <div key={i} className="stat-card">
                  <div className="stat-icon">{s.icon}</div>
                  <div className="stat-value">{s.val}</div>
                  <div className="stat-label">{s.label}</div>
                  {s.to && <Link to={s.to} className="stat-link">Manage →</Link>}
                </div>
              ))}
            </div>

            <div className="admin-section">
              <div className="admin-section-header">
                <div className="admin-section-title">Recent Orders</div>
                <Link to="/admin/orders" style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', borderBottom: '1px solid var(--black)', paddingBottom: 1 }}>View All</Link>
              </div>
              {recentOrders.length === 0 ? (
                <div className="empty-state"><div className="empty-icon">📋</div><div className="empty-title">No Orders Yet</div></div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table className="admin-table">
                    <thead>
                      <tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Amount</th><th>Status</th><th>Date</th></tr>
                    </thead>
                    <tbody>
                      {recentOrders.map(o => (
                        <tr key={o._id}>
                          <td><code style={{ fontSize: 11, background: 'var(--gray-100)', padding: '2px 6px' }}>#{o._id.slice(-8).toUpperCase()}</code></td>
                          <td style={{ fontWeight: 600 }}>{o.user?.name || 'Unknown'}</td>
                          <td>{o.items.length}</td>
                          <td style={{ fontWeight: 700 }}>₹{o.totalAmount.toLocaleString('en-IN')}</td>
                          <td><span style={{ background: sBg(o.status), color: sColor(o.status), padding: '3px 10px', fontSize: 10, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase' }}>{o.status}</span></td>
                          <td style={{ color: 'var(--gray-400)', fontSize: 12 }}>{new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
