import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await register(form.name, form.email, form.password, form.role);
    if (res.success) navigate(res.user?.role === 'admin' ? '/admin' : '/');
    else setError(res.message || 'Registration failed. Please try again.');
    setLoading(false);
  };

  return (
    <div className="auth-split">
      <div className="auth-panel">
        <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80" alt="" />
        <div className="auth-panel-content">
          <div style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2, lineHeight: 1.1 }}>
            Join<br /><span style={{ color: 'var(--accent)' }}>ShopEase</span>
          </div>
          <div style={{ width: 40, height: 2, background: 'var(--accent)', margin: '16px auto' }}></div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: 2, textTransform: 'uppercase', fontWeight: 700, lineHeight: 2 }}>
            Shop as Customer<br />or Sell as Admin
          </div>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-form-inner">
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--gray-400)', marginBottom: 8 }}>Get started</div>
          <h1 style={{ fontSize: 28, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 32 }}>Create Account</h1>

          {error && <div className="alert alert-error" style={{ marginBottom: 20 }}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Raj Sharma" required autoComplete="name" />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="raj@example.com" required autoComplete="email" />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" type="password" value={form.password} onChange={e => set('password', e.target.value)} placeholder="Min. 6 characters" required minLength={6} autoComplete="new-password" />
            </div>
            <div className="form-group">
              <label className="form-label">Account Type</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {[
                  { id: 'customer', icon: '🛍️', label: 'Customer', sub: 'Browse & buy' },
                  { id: 'admin', icon: '🏪', label: 'Seller', sub: 'List & sell' },
                ].map(r => (
                  <div key={r.id} onClick={() => set('role', r.id)} style={{ border: `2px solid ${form.role === r.id ? 'var(--black)' : 'var(--gray-200)'}`, padding: '14px 12px', cursor: 'pointer', textAlign: 'center', background: form.role === r.id ? 'var(--black)' : 'var(--white)', color: form.role === r.id ? 'var(--white)' : 'var(--black)', transition: 'all 0.15s' }}>
                    <div style={{ fontSize: 20, marginBottom: 5 }}>{r.icon}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase' }}>{r.label}</div>
                    <div style={{ fontSize: 10, opacity: 0.6, marginTop: 2 }}>{r.sub}</div>
                  </div>
                ))}
              </div>
            </div>
            <button type="submit" disabled={loading} style={{ width: '100%', background: 'var(--black)', color: 'var(--white)', border: 'none', padding: '15px', fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', cursor: loading ? 'wait' : 'pointer', opacity: loading ? 0.7 : 1, marginTop: 4, marginBottom: 20 }}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--gray-400)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--black)', fontWeight: 700, borderBottom: '1px solid var(--black)' }}>Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
