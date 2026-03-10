import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { products } from '../data/products';

const CATEGORIES = ['All', '100% Cotton', 'Bombay Yarn Dyed', 'Korean Fabrics', 'Chinese Import', 'Premium Fancy'];
const SIZES = ['M','L','XL','2XL','3XL','4XL','5XL','6XL','7XL','8XL','9XL','10XL'];

export default function Collection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeSize, setActiveSize] = useState('');
  const [sort, setSort] = useState('featured');

  const filtered = products
    .filter(p => activeFilter === 'All' || p.fabric.includes(activeFilter.split(' ')[0]))
    .filter(p => !activeSize || p.sizes.includes(activeSize))
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <>
      <Head>
        <title>Collection — OMNIR Shirts</title>
        <meta name="description" content="Browse our full collection of premium men's shirts. Sizes M to 10XL in 100% Cotton, Bombay Yarn Dyed, Korean, and Chinese imported fabrics." />
      </Head>

      <div className="page-hero">
        <p className="section-label">Our Collection</p>
        <h1 style={{ fontFamily: 'var(--serif)', fontWeight: 300 }}>
          Premium<br /><em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Shirts</em>
        </h1>
        <p style={{ marginTop: 20 }}>
          {products.length} styles. Sizes M to 10XL. Exceptional fabrics.
        </p>
      </div>

      <section className="section-sm">
        <div className="container">
          <div className="filter-bar">
            <div className="filters">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                  onClick={() => setActiveFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <select
                className="sort-select"
                value={sort}
                onChange={e => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name A–Z</option>
              </select>
            </div>
          </div>

          {/* Size Filter */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 48 }}>
            <button
              onClick={() => setActiveSize('')}
              style={{
                padding: '6px 14px',
                border: `1px solid ${!activeSize ? 'var(--text)' : 'var(--border)'}`,
                background: !activeSize ? 'var(--text)' : 'transparent',
                color: !activeSize ? 'var(--white)' : 'var(--text2)',
                fontSize: 11,
                letterSpacing: '0.1em',
                cursor: 'pointer'
              }}
            >
              All Sizes
            </button>
            {SIZES.map(sz => (
              <button
                key={sz}
                onClick={() => setActiveSize(sz === activeSize ? '' : sz)}
                style={{
                  padding: '6px 14px',
                  border: `1px solid ${activeSize === sz ? 'var(--gold)' : 'var(--border)'}`,
                  background: activeSize === sz ? 'var(--gold)' : 'transparent',
                  color: activeSize === sz ? 'var(--white)' : 'var(--text2)',
                  fontSize: 11,
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {sz}
              </button>
            ))}
          </div>

          <p style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 32 }}>
            {filtered.length} products
          </p>

          <div className="product-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {filtered.map((product, i) => (
              <Link key={product.id} href={`/product/${product.slug}`}>
                <div className="product-card reveal" style={{ transitionDelay: `${i * 0.06}s` }}>
                  <div className="product-img-wrap">
                    <img src={product.img} alt={product.name} loading="lazy" />
                    {product.badge && <span className="product-badge">{product.badge}</span>}
                    <div className="product-wishlist">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                    </div>
                    <div className="product-overlay">
                      <button className="product-quick-add">Quick Add to Bag</button>
                    </div>
                  </div>
                  <div className="product-info">
                    <div className="product-name">{product.name}</div>
                    <div className="product-fabric">{product.fabric}</div>
                    <div className="product-price-row">
                      <span className="product-price">₹{product.price.toLocaleString()}</span>
                      {product.oldPrice && (
                        <span className="product-price-old">₹{product.oldPrice.toLocaleString()}</span>
                      )}
                    </div>
                    <div className="product-swatches">
                      {product.colors.map((c, ci) => (
                        <div key={ci} className={`swatch ${ci === 0 ? 'active' : ''}`} style={{ background: c }} />
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text2)' }}>
              <p style={{ fontFamily: 'var(--serif)', fontSize: 28, marginBottom: 12 }}>No results found</p>
              <p style={{ fontSize: 14 }}>Try adjusting your filters</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
