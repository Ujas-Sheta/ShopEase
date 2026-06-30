import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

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

export default function ProductCard({ product }) {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const rating = fakeRating(product._id);
  const reviews = fakeReviews(product._id);
  const disc = discountPct(product.price);
  const original = Math.round(product.price / (1 - disc / 100));
  const isNew = product._id?.charCodeAt(0) % 3 === 0;

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { navigate('/login'); return; }
    if (loading) return;
    setLoading(true);
    const res = await addToCart(product._id, 1);
    if (res?.success !== false) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
    setLoading(false);
  };

  return (
    <Link to={`/products/${product._id}`} style={{ display: 'block' }}>
      <div className="product-card">
        <div className="product-img-wrap">
          <img
            src={product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'}
            alt={product.name}
            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'; }}
          />
          {isNew && <span className="product-badge">New</span>}
          {product.stock === 0 && <span className="product-badge product-badge-sale">Sold Out</span>}
        </div>
        <div className="product-info">
          <div className="product-cat">{product.category}</div>
          <div className="product-name">{product.name}</div>
          <div className="product-price-row">
            <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
            <span className="product-original">₹{original.toLocaleString('en-IN')}</span>
            <span className="product-discount">{disc}% off</span>
          </div>
          <div className="product-rating">
            <span className="rating-badge">★ {rating}</span>
            <span className="rating-count">({reviews.toLocaleString()})</span>
          </div>
        </div>
        {product.stock > 0 && user?.role !== 'admin' && (
          <button
            className="product-quick-add"
            onClick={handleAddToCart}
            disabled={loading}
            style={added ? { opacity: 1, transform: 'translateY(0)', background: 'var(--green)' } : {}}
          >
            {loading ? 'Adding...' : added ? '✓ Added to Cart' : 'Quick Add'}
          </button>
        )}
      </div>
    </Link>
  );
}
