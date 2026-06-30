import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/products?limit=8')
      .then(({ data }) => setFeatured(data.products || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <section className="hero">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800&q=80"
          alt="Hero"
          className="hero-img"
        />
        <div className="hero-overlay">
          <div className="hero-content">
            <div className="hero-tag">New Arrivals 2025</div>
            <h1 className="hero-title">Built for<br />Performance</h1>
            <p className="hero-sub">Premium products for people who demand the best from every day.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/products" className="hero-cta">Shop Now</Link>
              <Link to="/products?category=Electronics" className="hero-cta-outline">Explore</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="promo-strip">
        <div className="promo-item">
          <div className="promo-icon">🚚</div>
          <div className="promo-label">Free Shipping</div>
          <div className="promo-sub">On all orders</div>
        </div>
        <div className="promo-item">
          <div className="promo-icon">↩️</div>
          <div className="promo-label">Easy Returns</div>
          <div className="promo-sub">14 days after delivery</div>
        </div>
        <div className="promo-item">
          <div className="promo-icon">💵</div>
          <div className="promo-label">Cash on Delivery</div>
          <div className="promo-sub">Pay when it arrives</div>
        </div>
      </div>

      <div className="page-content">
        <div className="section">
          <div className="section-header">
            <div>
              <div className="section-tag">Curated for You</div>
              <div className="section-title">Featured Products</div>
            </div>
            <Link to="/products" className="section-link">View All</Link>
          </div>
          {loading ? (
            <div className="loading-wrap"><div className="spinner"></div></div>
          ) : featured.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📦</div>
              <div className="empty-title">No Products Yet</div>
              <div className="empty-sub">Run <code>node seed.js</code> in the backend folder to add demo products.</div>
            </div>
          ) : (
            <div className="products-grid">
              {featured.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </div>

      <div className="cat-split">
        <div className="cat-panel" onClick={() => navigate('/products?category=Fashion')}>
          <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80" alt="Fashion" />
          <div className="cat-panel-overlay">
            <div className="cat-panel-tag">Category</div>
            <div className="cat-panel-title">Fashion</div>
            <div className="cat-panel-sub">Clothing, footwear & accessories</div>
            <span className="cat-panel-btn">Shop Fashion</span>
          </div>
        </div>
        <div className="cat-panel" onClick={() => navigate('/products?category=Electronics')}>
          <img src="https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=900&q=80" alt="Electronics" />
          <div className="cat-panel-overlay">
            <div className="cat-panel-tag">Category</div>
            <div className="cat-panel-title">Electronics</div>
            <div className="cat-panel-sub">Gadgets, phones & more</div>
            <span className="cat-panel-btn">Shop Electronics</span>
          </div>
        </div>
      </div>

      <div className="page-content">
        <div className="section">
          <div className="section-header">
            <div>
              <div className="section-tag">Browse by Category</div>
              <div className="section-title">Shop Everything</div>
            </div>
          </div>
          <div className="cat-row">
            {[
              { name: 'Sports', img: 'https://images.unsplash.com/photo-1571019613914-85f342c6a11e?w=600&q=80' },
              { name: 'Books', img: 'https://images.unsplash.com/photo-1524578271613-d73c2cebcbaf?w=600&q=80' },
              { name: 'Home & Living', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80' },
              { name: 'Fashion', img: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&q=80' },
            ].map(cat => (
              <Link key={cat.name} to={`/products?category=${encodeURIComponent(cat.name)}`} className="cat-card">
                <img src={cat.img} alt={cat.name} />
                <div className="cat-card-label">{cat.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="newsletter-section">
        <div className="newsletter-tag">Stay in the loop</div>
        <div className="newsletter-title">Join the Movement</div>
        <div className="newsletter-sub">Exclusive drops, offers and updates straight to your inbox.</div>
        <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
          <input className="newsletter-input" type="email" placeholder="Enter your email" />
          <button className="newsletter-btn">Subscribe</button>
        </form>
      </div>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-grid">
            <div>
              <div className="footer-brand-name">Shop<span>Ease</span></div>
              <div className="footer-brand-desc">A premium marketplace for quality products across electronics, fashion, sports and more. Trusted by thousands of happy customers.</div>
            </div>
            <div>
              <div className="footer-col-title">Shop</div>
              <Link to="/products" className="footer-link">All Products</Link>
              <Link to="/products?category=Electronics" className="footer-link">Electronics</Link>
              <Link to="/products?category=Fashion" className="footer-link">Fashion</Link>
              <Link to="/products?category=Sports" className="footer-link">Sports</Link>
            </div>
            <div>
              <div className="footer-col-title">Account</div>
              <Link to="/login" className="footer-link">Login</Link>
              <Link to="/register" className="footer-link">Register</Link>
              <Link to="/orders" className="footer-link">My Orders</Link>
              <Link to="/cart" className="footer-link">Cart</Link>
            </div>
            <div>
              <div className="footer-col-title">Support</div>
              <span className="footer-link">Cash on Delivery</span>
              <span className="footer-link">Free Shipping</span>
              <span className="footer-link">14-Day Returns</span>
              <span className="footer-link">Contact Us</span>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-copy">© 2025 ShopEase. All rights reserved.</div>
            <div className="footer-copy">Made with ❤️</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
