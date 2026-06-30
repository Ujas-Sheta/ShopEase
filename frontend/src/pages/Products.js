import React, { useEffect, useState, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import API from '../api/axios';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home & Living', 'Sports', 'Books'];
const PRICE_RANGES = [
  { label: 'Under ₹500', min: 0, max: 500 },
  { label: '₹500 – ₹2,000', min: 500, max: 2000 },
  { label: '₹2,000 – ₹10,000', min: 2000, max: 10000 },
  { label: '₹10,000+', min: 10000, max: 999999 },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [filterOpen, setFilterOpen] = useState(false);

  const category = searchParams.get('category') || 'All';
  const sort = searchParams.get('sort') || 'newest';
  const page = Number(searchParams.get('page')) || 1;
  const priceRange = searchParams.get('price') || '';

  const setParam = (key, val) => {
    const p = new URLSearchParams(searchParams);
    if (val) p.set(key, val); else p.delete(key);
    p.set('page', '1');
    setSearchParams(p);
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category !== 'All') params.set('category', category);
      if (searchParams.get('search')) params.set('search', searchParams.get('search'));
      if (sort !== 'newest') params.set('sort', sort);
      params.set('page', page);
      params.set('limit', 12);
      const { data } = await API.get(`/products?${params}`);
      let prods = data.products || [];
      if (priceRange) {
        const r = PRICE_RANGES.find(r => r.label === priceRange);
        if (r) prods = prods.filter(p => p.price >= r.min && p.price <= r.max);
      }
      setProducts(prods);
      setTotal(data.total || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [category, sort, page, priceRange, searchParams]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleSearch = (e) => {
    e.preventDefault();
    const p = new URLSearchParams(searchParams);
    if (search.trim()) p.set('search', search.trim()); else p.delete('search');
    p.set('page', '1');
    setSearchParams(p);
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <div className="page-content">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span className="breadcrumb-sep">›</span>
          <span>Products</span>
          {category !== 'All' && <><span className="breadcrumb-sep">›</span><span>{category}</span></>}
        </div>

        <form onSubmit={handleSearch} style={{ display: 'flex', marginBottom: 24, maxWidth: 480, border: '1.5px solid var(--black)' }}>
          <input
            className="form-input"
            style={{ border: 'none', flex: 1 }}
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
          />
          {search && (
            <button type="button" onClick={() => { setSearch(''); setParam('search', ''); }}
              style={{ padding: '0 12px', background: 'none', border: 'none', fontSize: 18, color: 'var(--gray-400)', cursor: 'pointer' }}>
              ×
            </button>
          )}
          <button type="submit" style={{ background: 'var(--black)', color: 'var(--white)', padding: '0 18px', border: 'none', cursor: 'pointer', fontSize: 11, fontWeight: 700, letterSpacing: 1, whiteSpace: 'nowrap' }}>
            Search
          </button>
        </form>

        <button
          onClick={() => setFilterOpen(o => !o)}
          style={{ display: 'none', marginBottom: 16, background: 'var(--white)', border: '1.5px solid var(--black)', padding: '9px 18px', fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', cursor: 'pointer' }}
          className="filter-toggle-btn">
          {filterOpen ? 'Hide Filters' : 'Show Filters'}
        </button>

        <div className="products-page">
          <div className={`filter-sidebar${filterOpen ? ' filter-sidebar-open' : ''}`}>
            <div className="filter-sidebar-title">Filter</div>
            <div className="filter-section">
              <div className="filter-section-title">Category</div>
              {CATEGORIES.map(cat => (
                <label key={cat} className={`filter-option${category === cat ? ' active' : ''}`}>
                  <input type="radio" name="cat" checked={category === cat} onChange={() => setParam('category', cat === 'All' ? '' : cat)} />
                  {cat}
                </label>
              ))}
            </div>
            <div className="filter-section">
              <div className="filter-section-title">Price</div>
              <label className={`filter-option${!priceRange ? ' active' : ''}`}>
                <input type="radio" name="price" checked={!priceRange} onChange={() => setParam('price', '')} />
                All Prices
              </label>
              {PRICE_RANGES.map(r => (
                <label key={r.label} className={`filter-option${priceRange === r.label ? ' active' : ''}`}>
                  <input type="radio" name="price" checked={priceRange === r.label} onChange={() => setParam('price', r.label)} />
                  {r.label}
                </label>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: 'var(--gray-400)' }}>
                {loading ? '—' : `${products.length} Products`}
              </div>
              <select className="form-input" style={{ width: 'auto', padding: '8px 36px 8px 12px' }} value={sort}
                onChange={e => setParam('sort', e.target.value)}>
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name">Name A–Z</option>
              </select>
            </div>

            {loading ? (
              <div className="loading-wrap"><div className="spinner"></div></div>
            ) : products.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <div className="empty-title">No Products Found</div>
                <div className="empty-sub">Try a different search or filter</div>
                <button className="btn-primary" onClick={() => setSearchParams({})}>Clear Filters</button>
              </div>
            ) : (
              <>
                <div className="products-grid">
                  {products.map(p => <ProductCard key={p._id} product={p} />)}
                </div>
                {total > 12 && (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 40 }}>
                    {page > 1 && (
                      <button className="btn-primary" onClick={() => setParam('page', page - 1)}>← Prev</button>
                    )}
                    {products.length === 12 && (
                      <button className="btn-primary" onClick={() => setParam('page', page + 1)} style={{ background: 'var(--gray-100)', color: 'var(--black)' }}>
                        Next →
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
