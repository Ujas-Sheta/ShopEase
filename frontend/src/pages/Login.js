import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await login(form.email, form.password);
    if (res.success) navigate(res.user?.role === 'admin' ? '/admin' : '/');
    else setError(res.message || 'Login failed. Please check your credentials.');
    setLoading(false);
  };

  return (
    <div className="auth-split">
      <div className="auth-panel">
        <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80" alt="" />
        <div className="auth-panel-content">
          <div style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 12, lineHeight: 1 }}>
            Shop<span style={{ color: 'var(--accent)' }}>Ease</span>
          </div>
          <div style={{ width: 40, height: 2, background: 'var(--accent)', margin: '16px auto' }}></div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: 2, textTransform: 'uppercase', fontWeight: 700, lineHeight: 2 }}>
            Free Shipping<br />Easy Returns<br />Cash on Delivery
          </div>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-form-inner">
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--gray-400)', marginBottom: 8 }}>Welcome back</div>
          <h1 style={{ fontSize: 28, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 32 }}>Sign In</h1>

          {error && <div className="alert alert-error" style={{ marginBottom: 20 }}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" required autoComplete="email" />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" type="password" value={form.password} onChange={e => set('password', e.target.value)} placeholder="••••••••" required autoComplete="current-password" />
            </div>
            <button type="submit" disabled={loading} style={{ width: '100%', background: 'var(--black)', color: 'var(--white)', border: 'none', padding: '15px', fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', cursor: loading ? 'wait' : 'pointer', opacity: loading ? 0.7 : 1, marginBottom: 20, marginTop: 4 }}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--gray-400)', marginBottom: 28 }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--black)', fontWeight: 700, borderBottom: '1px solid var(--black)' }}>Create Account</Link>
          </div>

          <div style={{ padding: '14px 16px', background: 'var(--gray-50)', borderLeft: '3px solid var(--accent)' }}>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--gray-400)', marginBottom: 8 }}>Demo Accounts</div>
            <div style={{ fontSize: 11, color: 'var(--gray-600)', lineHeight: 2 }}>
              <strong>Customer:</strong> customer@example.com / password123<br />
              <strong>Seller:</strong> admin@example.com / admin123
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
