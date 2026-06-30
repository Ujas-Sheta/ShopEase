import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const search = (e) => {
    e.preventDefault();
    navigate(query.trim() ? `/products?search=${encodeURIComponent(query.trim())}` : '/products');
    setQuery('');
    setOpen(false);
  };

  return (
    <>
      <div className="announce-bar">
        Free Shipping on All Orders &nbsp;·&nbsp; Easy 14-Day Returns &nbsp;·&nbsp; Cash on Delivery
      </div>

      <nav className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link to="/" className="navbar-logo">Shop<span>Ease</span></Link>

          <div className="navbar-links">
            <Link to="/products" className="navbar-link">All</Link>
            <Link to="/products?category=Electronics" className="navbar-link">Electronics</Link>
            <Link to="/products?category=Fashion" className="navbar-link">Fashion</Link>
            <Link to="/products?category=Sports" className="navbar-link">Sports</Link>
            <Link to="/products?category=Books" className="navbar-link">Books</Link>
          </div>

          <form className="navbar-search" onSubmit={search}>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search products..."
            />
            <button type="submit">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
          </form>

          <div className="navbar-icons">
            {user?.role === 'admin' && (
              <Link to="/admin" className="navbar-link">Admin</Link>
            )}
            {user ? (
              <>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.5, color: 'var(--black)', background: 'var(--gray-100)', padding: '4px 10px' }}>
                  {user.name.length > 5 ? user.name.slice(0, 5) + '.' : user.name}
                </span>
                <Link to="/orders" className="navbar-link">Orders</Link>
                <button onClick={logout} className="navbar-link nav-btn">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="navbar-link">Login</Link>
                <Link to="/register" className="navbar-link">Register</Link>
              </>
            )}
            <Link to="/cart" className="navbar-icon-btn">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {cartCount > 0 && <span className="cart-badge">{cartCount > 9 ? '9+' : cartCount}</span>}
            </Link>
          </div>

          <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="Menu">
            <span className={`ham-line${open ? ' open' : ''}`}></span>
            <span className={`ham-line${open ? ' open' : ''}`}></span>
            <span className={`ham-line${open ? ' open' : ''}`}></span>
          </button>
        </div>

        <div className={`mobile-menu${open ? ' mobile-menu-open' : ''}`}>
          <form className="mobile-search" onSubmit={search}>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." />
            <button type="submit">Search</button>
          </form>
          <Link to="/products" className="mobile-link">All Products</Link>
          <Link to="/products?category=Electronics" className="mobile-link">Electronics</Link>
          <Link to="/products?category=Fashion" className="mobile-link">Fashion</Link>
          <Link to="/products?category=Sports" className="mobile-link">Sports</Link>
          <Link to="/products?category=Books" className="mobile-link">Books</Link>
          <div className="mobile-divider"></div>
          {user?.role === 'admin' && <Link to="/admin" className="mobile-link">Admin Panel</Link>}
          {user ? (
            <>
              <Link to="/orders" className="mobile-link">My Orders</Link>
              <Link to="/cart" className="mobile-link">Cart {cartCount > 0 && `(${cartCount})`}</Link>
              <button onClick={logout} className="mobile-link mobile-link-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="mobile-link">Login</Link>
              <Link to="/register" className="mobile-link">Register</Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
}
