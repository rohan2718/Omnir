import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { products, getProduct } from '../../data/products';

export async function getStaticPaths() {
  return {
    paths: products.map(p => ({ params: { slug: p.slug } })),
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const product = getProduct(params.slug);
  const related = products.filter(p => p.slug !== params.slug).slice(0, 4);
  return { props: { product, related } };
}

export default function ProductDetail({ product, related }) {
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAddToCart = () => {
    if (!selectedSize) { alert('Please select a size'); return; }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <>
      <Head>
        <title>{product.name} — OMNIR Shirts</title>
        <meta name="description" content={product.description} />
      </Head>

      <div className="product-detail">
        {/* Gallery */}
        <div className="product-gallery">
          <img
            src={product.gallery[activeImg] || product.img}
            alt={product.name}
            className="product-gallery-main"
          />
          {product.gallery.length > 1 && (
            <div className="product-gallery-thumbs">
              {product.gallery.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${product.name} view ${i + 1}`}
                  className={`thumb ${i === activeImg ? 'active' : ''}`}
                  onClick={() => setActiveImg(i)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="product-detail-info">
          <div className="pd-breadcrumb">
            <Link href="/">Home</Link>
            {' / '}
            <Link href="/collection">Collection</Link>
            {' / '}
            {product.name}
          </div>

          {product.badge && (
            <span className="product-badge" style={{ position: 'static', display: 'inline-block' }}>
              {product.badge}
            </span>
          )}

          <h1 className="pd-title">{product.name}</h1>

          <div>
            <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text2)', marginBottom: 4 }}>
              Fabric
            </p>
            <p style={{ fontFamily: 'var(--serif)', fontSize: 18 }}>{product.fabric}</p>
          </div>

          <div className="pd-price">
            ₹{product.price.toLocaleString()}
            {product.oldPrice && (
              <span style={{ fontSize: 18, color: 'var(--text2)', textDecoration: 'line-through', marginLeft: 12 }}>
                ₹{product.oldPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Colors */}
          <div>
            <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text2)', marginBottom: 12 }}>
              Colour Options
            </p>
            <div className="product-swatches" style={{ gap: 12 }}>
              {product.colors.map((c, i) => (
                <div key={i} className={`swatch active`} style={{ background: c, width: 24, height: 24 }} />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <p style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text2)' }}>
                Select Size
              </p>
              <Link href="/size-guide" style={{ fontSize: 11, color: 'var(--gold)', textDecoration: 'underline' }}>
                Size Guide
              </Link>
            </div>
            <div className="pd-sizes">
              {product.sizes.map(sz => (
                <button
                  key={sz}
                  className={`pd-size ${selectedSize === sz ? 'active' : ''}`}
                  onClick={() => setSelectedSize(sz)}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="pd-add-btn">
            <button
              className={`btn-primary ${added ? 'btn-gold' : ''}`}
              style={{ flex: 1, justifyContent: 'center', background: added ? 'var(--gold)' : undefined }}
              onClick={handleAddToCart}
            >
              {added ? '✓ Added to Bag' : 'Add to Bag'}
            </button>
            <button className="btn-outline" style={{ padding: '14px 16px' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>

          {/* Description */}
          <div className="pd-description">
            <p>{product.description}</p>
          </div>

          {/* Features */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, borderTop: '1px solid var(--border)', paddingTop: 28 }}>
            {[
              ['🚚', 'Free shipping on orders above ₹2,000'],
              ['↩️', 'Easy returns within 7 days'],
              ['✂️', 'Custom alterations available in-store'],
              ['🏆', 'Since 2001 — 23+ years of excellence']
            ].map(([icon, text]) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: 'var(--text2)' }}>
                <span>{icon}</span>
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="section" style={{ background: 'var(--bg2)' }}>
        <div className="container">
          <div style={{ marginBottom: 48 }}>
            <p className="section-label">You May Also Like</p>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 40, fontWeight: 300 }}>Related Styles</h2>
          </div>
          <div className="product-grid">
            {related.map((p, i) => (
              <Link key={p.id} href={`/product/${p.slug}`}>
                <div className="product-card reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="product-img-wrap">
                    <img src={p.img} alt={p.name} loading="lazy" />
                    {p.badge && <span className="product-badge">{p.badge}</span>}
                    <div className="product-overlay">
                      <button className="product-quick-add">View Product</button>
                    </div>
                  </div>
                  <div className="product-info">
                    <div className="product-name">{p.name}</div>
                    <div className="product-fabric">{p.fabric}</div>
                    <div className="product-price-row">
                      <span className="product-price">₹{p.price.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
