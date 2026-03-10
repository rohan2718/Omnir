import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { products } from '../data/products';

const HeroCanvas = dynamic(() => import('../components/HeroCanvas'), { ssr: false });

const TICKER_ITEMS = [
  'Premium Fabrics', 'Big Sizes M to 10XL', 'Since 2001', 'Ahmedabad, India',
  'Free Shipping Above ₹2000', '100% Cotton Collection', 'Korean & Chinese Imports',
  'Premium Fabrics', 'Big Sizes M to 10XL', 'Since 2001', 'Ahmedabad, India',
  'Free Shipping Above ₹2000', '100% Cotton Collection', 'Korean & Chinese Imports',
];

const FABRICS = [
  {
    icon: '🌿',
    name: '100% Cotton',
    desc: 'Naturally breathable. Sourced for Indian climates. Woven to retain softness through years of wear.',
    num: '01'
  },
  {
    icon: '🧵',
    name: 'Bombay Yarn Dyed',
    desc: 'The city\'s weaving tradition bottled in every thread. Rich colour depth, built to last.',
    num: '02'
  },
  {
    icon: '🇰🇷',
    name: 'Korean Fabrics',
    desc: 'Imported precision. Korean textile expertise delivers unrivalled drape and texture refinement.',
    num: '03'
  },
  {
    icon: '🇨🇳',
    name: 'Chinese Imports',
    desc: 'Silk-touch finishes and luxury weaves from Shanghai\'s finest mills. Reserved for our premium range.',
    num: '04'
  },
];

const REVIEWS = [
  {
    text: 'The fabric quality is exceptional — soft, breathable, and long-lasting. I\'ve been wearing OMNIR shirts for four years and they still look new.',
    author: 'Rajesh P.',
    rating: 5
  },
  {
    text: 'Finally found shirts that actually fit properly at my size. The 4XL fits perfectly — not tent-like, but genuinely tailored.',
    author: 'Suresh M.',
    rating: 5
  },
  {
    text: 'Very good quality and service. The store team helped me find the perfect fit. Will definitely buy more and recommend to friends.',
    author: 'Kiran D.',
    rating: 5
  },
];

const LOOKBOOK_IMGS = [
  'https://images.unsplash.com/photo-1602810316498-ab67cf68c8e1?w=500&q=80',
  'https://images.unsplash.com/photo-1563630423918-b58f07336ac9?w=400&q=80',
  'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=500&q=80',
  'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400&q=80',
  'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&q=80',
  'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=400&q=80',
];

export default function Home() {
  const lookbookRef = useRef(null);

  useEffect(() => {
    // Drag-scroll lookbook
    const el = lookbookRef.current;
    if (!el) return;
    let isDown = false, startX, scrollLeft;
    const down = (e) => { isDown = true; startX = e.pageX - el.offsetLeft; scrollLeft = el.scrollLeft; };
    const up = () => { isDown = false; };
    const move = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      el.scrollLeft = scrollLeft - (x - startX) * 1.5;
    };
    el.addEventListener('mousedown', down);
    el.addEventListener('mouseup', up);
    el.addEventListener('mouseleave', up);
    el.addEventListener('mousemove', move);
    return () => {
      el.removeEventListener('mousedown', down);
      el.removeEventListener('mouseup', up);
      el.removeEventListener('mouseleave', up);
      el.removeEventListener('mousemove', move);
    };
  }, []);

  // Size bubble animation
  useEffect(() => {
    const bubbles = document.querySelectorAll('.size-bubble');
    bubbles.forEach((b, i) => {
      setTimeout(() => b.classList.add('featured'), i * 200);
      setTimeout(() => b.classList.remove('featured'), i * 200 + 600);
    });
  }, []);

  return (
    <>
      <Head>
        <title>OMNIR Shirts – Crafted for Presence, Designed for Stature</title>
        <meta name="description" content="Premium men's shirts from Ahmedabad. Specialising in big sizes M to 10XL since 2001. 100% Cotton, Bombay Yarn Dyed, Korean & Chinese imported fabrics." />
      </Head>

      {/* ── HERO ── */}
      <section className="hero">
        <HeroCanvas />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <p className="hero-eyebrow reveal">Since 2001 · Ahmedabad, India</p>
          <h1 className="hero-title reveal" style={{ transitionDelay: '0.1s' }}>
            Crafted for<br /><em>Presence</em>
          </h1>
          <p className="hero-subtitle reveal" style={{ transitionDelay: '0.2s' }}>
            Designed for Stature
          </p>
          <p className="hero-desc reveal" style={{ transitionDelay: '0.3s' }}>
            Premium shirts for men of substance. Extended sizing from M to 10XL, 
            crafted in fabrics that honour the bigger frame.
          </p>
          <div className="hero-ctas reveal" style={{ transitionDelay: '0.4s' }}>
            <Link href="/collection" className="btn-primary">
              Shop Collection
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link href="/story" className="btn-outline">Our Story</Link>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line"></div>
          <span>Scroll</span>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div className="ticker-bar">
        <div className="ticker-track">
          {TICKER_ITEMS.map((item, i) => (
            <div key={i} className="ticker-item">
              <span className="ticker-dot"></span>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* ── BRAND STORY ── */}
      <section className="section">
        <div className="container">
          <div className="story-grid">
            <div className="story-text">
              <p className="section-label reveal">Est. 2001</p>
              <h2 className="t-headline reveal" style={{ fontSize: 'clamp(36px, 4vw, 56px)', marginBottom: 24, transitionDelay: '0.1s' }}>
                A Legacy of<br />Perfect Fit
              </h2>
              <div className="divider reveal" style={{ transitionDelay: '0.15s' }}></div>
              <p className="t-body reveal" style={{ color: 'var(--text2)', maxWidth: 480, transitionDelay: '0.2s' }}>
                For over two decades, OMNIR has understood something the fashion world 
                often overlooks: strength deserves elegance. We design for men with broader 
                builds, stronger frames — men who refuse to compromise between comfort and style.
              </p>
              <p className="t-body reveal" style={{ color: 'var(--text2)', maxWidth: 480, marginTop: 20, transitionDelay: '0.25s' }}>
                Founded in the heart of Ahmedabad's historic Lati Bazaar, our shirts are 
                born from a deep knowledge of Indian textiles and an unwavering commitment 
                to excellence in every stitch.
              </p>
              <div className="story-stats reveal" style={{ transitionDelay: '0.3s' }}>
                <div>
                  <div className="story-stat-num">23+</div>
                  <div className="story-stat-label">Years of Excellence</div>
                </div>
                <div>
                  <div className="story-stat-num">10K+</div>
                  <div className="story-stat-label">Happy Customers</div>
                </div>
                <div>
                  <div className="story-stat-num">M–10XL</div>
                  <div className="story-stat-label">Size Range</div>
                </div>
                <div>
                  <div className="story-stat-num">5</div>
                  <div className="story-stat-label">Fabric Categories</div>
                </div>
              </div>
            </div>

            <div className="story-visual reveal" style={{ transitionDelay: '0.2s' }}>
              <img
                src="https://images.unsplash.com/photo-1563630423918-b58f07336ac9?w=800&q=80"
                alt="OMNIR shirt quality"
              />
              <div className="story-tag">
                <div className="story-tag-num">2001</div>
                <div className="story-tag-text">Year Founded</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED COLLECTION ── */}
      <section className="section-sm" style={{ background: 'var(--bg2)' }}>
        <div className="container">
          <div className="collection-header">
            <div>
              <p className="section-label">Featured Collection</p>
              <h2 style={{ fontFamily: 'var(--serif)', fontWeight: 300, fontSize: 'clamp(36px, 4vw, 60px)', lineHeight: 1.1 }}>
                The OMNIR<br /><em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Edit</em>
              </h2>
            </div>
            <Link href="/collection" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', borderBottom: '1px solid var(--text)', paddingBottom: 2 }}>
              View All
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>

          <div className="product-grid">
            {products.slice(0, 4).map((product, i) => (
              <Link key={product.id} href={`/product/${product.slug}`}>
                <div className="product-card reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="product-img-wrap">
                    <img src={product.img} alt={product.name} loading="lazy" />
                    {product.badge && <span className="product-badge">{product.badge}</span>}
                    <div className="product-wishlist">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                    </div>
                    <div className="product-overlay">
                      <button className="product-quick-add">Quick Add</button>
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
        </div>
      </section>

      {/* ── SIZE SPECIALIZATION ── */}
      <section className="size-section">
        <div className="container">
          <div className="size-grid">
            <div className="size-text">
              <p className="section-label">Our Speciality</p>
              <h2 className="size-title reveal">
                Built for<br />Bigger Frames.
              </h2>
              <p className="size-desc reveal" style={{ transitionDelay: '0.1s' }}>
                We believe every man deserves a shirt that fits with intention. 
                Our extended size range covers M through 10XL — each size cut 
                with the same precision and care as our core collection.
              </p>
              <div className="size-bubbles reveal" style={{ transitionDelay: '0.2s' }}>
                {['M','L','XL','2XL','3XL','4XL','5XL','6XL','7XL','8XL','9XL','10XL'].map(s => (
                  <div key={s} className="size-bubble">{s}</div>
                ))}
              </div>
              <Link href="/size-guide" className="btn-gold reveal" style={{ transitionDelay: '0.3s' }}>
                View Size Guide
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
            <div className="size-visual reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="size-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&q=80"
                  alt="Perfect fit shirts"
                />
              </div>
              <div className="size-card-float">
                <span className="num">10XL</span>
                <span className="label">Maximum Size</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LOOKBOOK ── */}
      <section className="lookbook">
        <div className="lookbook-title-row">
          <div>
            <p className="section-label">Lookbook</p>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 300 }}>
              The OMNIR<br />Aesthetic
            </h2>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text2)', maxWidth: 300 }}>
            Drag to explore. Each shirt tells the story of a man who demands excellence.
          </p>
        </div>
        <div className="lookbook-scroll" ref={lookbookRef}>
          {LOOKBOOK_IMGS.map((src, i) => (
            <div key={i} className="lookbook-item">
              <img src={src} alt={`Lookbook ${i + 1}`} loading="lazy" />
              <div className="lookbook-caption">
                <p style={{ fontFamily: 'var(--serif)', fontSize: 18, marginBottom: 4 }}>
                  {['Oxford Premium', 'Classic Linen', 'Bombay Yarn', 'Korean Blend', 'Mandarin Collar', 'Heritage Check'][i]}
                </p>
                <p style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.8 }}>
                  Explore →
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FABRIC QUALITY ── */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 64px' }}>
            <p className="section-label reveal">Material Excellence</p>
            <h2 className="t-headline reveal" style={{ fontSize: 'clamp(36px, 4vw, 56px)', transitionDelay: '0.1s' }}>
              Fabric Speaks<br />Before You Do
            </h2>
          </div>
          <div className="fabrics-grid">
            {FABRICS.map((f, i) => (
              <div key={i} className="fabric-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="fabric-icon">{f.icon}</div>
                <div className="fabric-name">{f.name}</div>
                <p className="fabric-desc">{f.desc}</p>
                <div className="fabric-num">{f.num}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="section reviews-bg">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <p className="section-label reveal">Customer Reviews</p>
            <h2 className="t-headline reveal" style={{ fontSize: 'clamp(32px, 4vw, 52px)', transitionDelay: '0.1s' }}>
              What Our Customers Say
            </h2>
          </div>
          <div className="reviews-grid">
            {REVIEWS.map((r, i) => (
              <div key={i} className="review-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="review-quote">"</div>
                <div className="review-stars">
                  {[...Array(r.rating)].map((_, si) => (
                    <svg key={si} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
                    </svg>
                  ))}
                </div>
                <p className="review-text">"{r.text}"</p>
                <div className="review-author">
                  <div className="review-avatar">{r.author[0]}</div>
                  <div>
                    <div className="review-name">{r.author}</div>
                    <div className="review-source">Google Review · Verified Purchase</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ background: 'var(--text)', padding: '100px 0', textAlign: 'center' }}>
        <div className="container">
          <p style={{ fontFamily: 'var(--sans)', fontSize: 10, fontWeight: 500, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 20 }}>
            Ready to Dress Better?
          </p>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(36px, 5vw, 72px)', fontWeight: 300, color: 'var(--white)', lineHeight: 1.1, marginBottom: 16 }}>
            Discover Your Perfect Fit
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', maxWidth: 440, margin: '0 auto 48px', lineHeight: 1.8 }}>
            Visit our store in Ahmedabad or explore the full collection online. 
            Sizes M to 10XL always in stock.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap' }}>
            <Link href="/collection" className="btn-gold">
              Shop Now
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '14px 36px', border: '1px solid rgba(255,255,255,0.25)', color: 'rgba(255,255,255,0.8)', fontSize: 11, fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', transition: 'all 0.3s ease' }}>
              Visit Store
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
