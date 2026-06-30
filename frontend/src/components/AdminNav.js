import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminNav({ active }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  const links = [
    { id: 'dashboard', label: 'Dashboard', to: '/admin' },
    { id: 'products', label: 'Products', to: '/admin/products' },
    { id: 'orders', label: 'Orders', to: '/admin/orders' },
    { id: 'users', label: 'Users', to: '/admin/users' },
  ];

  return (
    <>
      <div className="admin-mobile-topbar">
        <div className="admin-logo" style={{ padding: '0 16px', border: 'none' }}>Shop<span>Ease</span></div>
        <button onClick={() => setOpen(o => !o)} style={{ background: 'none', border: 'none', color: 'var(--white)', fontSize: 22, padding: '0 16px', cursor: 'pointer' }}>☰</button>
      </div>

      <div className={`admin-sidebar${open ? ' admin-sidebar-open' : ''}`}>
        <div className="admin-logo">Shop<span>Ease</span></div>
        <nav style={{ flex: 1 }}>
          {links.map(l => (
            <Link key={l.id} to={l.to} className={`admin-nav-item${active === l.id ? ' active' : ''}`} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Link to="/" style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase' }}>← Back to Store</Link>
          <button onClick={handleLogout} style={{ background: 'none', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.5)', padding: '8px 12px', fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', cursor: 'pointer', textAlign: 'left' }}>Logout</button>
        </div>
      </div>
    </>
  );
}
