import Head from 'next/head';
import Link from 'next/link';

export default function Story() {
  return (
    <>
      <Head>
        <title>Our Story — OMNIR Shirts</title>
        <meta name="description" content="The story of OMNIR Shirts — 23 years of premium shirt crafting in Ahmedabad's historic Lati Bazaar." />
      </Head>

      {/* Hero */}
      <div style={{ paddingTop: 'var(--nav-height)', background: 'var(--text)', color: 'var(--white)', minHeight: '70vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.08 }}>
          <img
            src="https://images.unsplash.com/photo-1602810316498-ab67cf68c8e1?w=1200&q=80"
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 24 }}>
            Est. 2001 · Ahmedabad
          </p>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(52px, 8vw, 100px)', fontWeight: 300, lineHeight: 1.05, color: 'var(--white)', maxWidth: 800, marginBottom: 32 }}>
            Dressed by<br /><em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Conviction</em>
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)', maxWidth: 520, lineHeight: 1.8 }}>
            For over two decades, OMNIR has been the quiet name behind the 
            wardrobe of discerning men across Gujarat and beyond.
          </p>
        </div>
      </div>

      {/* Founder Quote */}
      <section style={{ background: 'var(--bg2)', padding: '100px 0' }}>
        <div className="container" style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 300, fontStyle: 'italic', lineHeight: 1.6, color: 'var(--text)', marginBottom: 32 }}>
            "I started OMNIR because I was tired of watching strong, 
            broad-shouldered men settle for shirts that didn't fit them 
            properly. Every man deserves to feel well-dressed."
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <div style={{ width: 48, height: 1, background: 'var(--gold)' }}></div>
            <p style={{ fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text2)' }}>
              Founder, OMNIR Shirts
            </p>
            <div style={{ width: 48, height: 1, background: 'var(--gold)' }}></div>
          </div>
        </div>
      </section>

      {/* Story Content */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 100, marginBottom: 100 }}>
            <div className="reveal">
              <img
                src="https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=700&q=80"
                alt="OMNIR fabrics"
                style={{ width: '100%', height: 500, objectFit: 'cover' }}
              />
            </div>
            <div style={{ paddingTop: 40 }}>
              <p className="section-label reveal">The Beginning</p>
              <h2 className="reveal" style={{ fontFamily: 'var(--serif)', fontSize: 48, fontWeight: 300, marginBottom: 28, transitionDelay: '0.1s' }}>
                Born in<br />Lati Bazaar
              </h2>
              <p className="t-body reveal" style={{ color: 'var(--text2)', marginBottom: 20, transitionDelay: '0.15s' }}>
                In 2001, on the historic streets of Kalupur's Lati Bazaar — where 
                Ahmedabad's textile trade has thrived for centuries — OMNIR opened 
                its doors with a singular mission: to create shirts of genuine quality 
                for men who have been overlooked by mainstream fashion.
              </p>
              <p className="t-body reveal" style={{ color: 'var(--text2)', transitionDelay: '0.2s' }}>
                The name OMNIR reflects our philosophy. It carries a sense of 
                completeness, of presence. A shirt that makes a man feel whole, 
                not just dressed.
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 100 }}>
            <div style={{ paddingTop: 40 }}>
              <p className="section-label reveal">Our Craft</p>
              <h2 className="reveal" style={{ fontFamily: 'var(--serif)', fontSize: 48, fontWeight: 300, marginBottom: 28, transitionDelay: '0.1s' }}>
                Fabric First,<br />Always
              </h2>
              <p className="t-body reveal" style={{ color: 'var(--text2)', marginBottom: 20, transitionDelay: '0.15s' }}>
                We source fabrics from across India and the world — 100% cotton 
                that breathes in Gujarat's climate, Bombay's legendary yarn-dyed 
                weaves, precision-engineered Korean textiles, and the silk-touch 
                imports of Shanghai's finest mills.
              </p>
              <p className="t-body reveal" style={{ color: 'var(--text2)', marginBottom: 32, transitionDelay: '0.2s' }}>
                Each fabric is selected not just for its beauty, but for its 
                suitability to the Indian body, the Indian climate, and the 
                Indian way of life.
              </p>
              <Link href="/collection" className="btn-primary reveal" style={{ transitionDelay: '0.25s', display: 'inline-flex' }}>
                Explore the Collection
              </Link>
            </div>
            <div className="reveal" style={{ transitionDelay: '0.2s' }}>
              <img
                src="https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=700&q=80"
                alt="Fabric quality"
                style={{ width: '100%', height: 500, objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section" style={{ background: 'var(--bg2)' }}>
        <div className="container">
          <p className="section-label reveal">Our Journey</p>
          <h2 className="reveal" style={{ fontFamily: 'var(--serif)', fontSize: 48, fontWeight: 300, marginBottom: 60, transitionDelay: '0.1s' }}>
            23 Years of Excellence
          </h2>
          <div className="story-page-timeline">
            {[
              { year: '2001', text: 'OMNIR founded in Lati Bazaar, Ahmedabad. Starting with a small collection of cotton shirts focused on quality and fit.' },
              { year: '2005', text: 'Introduction of the Bombay Yarn Dyed collection — our most beloved range, winning loyal customers across Gujarat.' },
              { year: '2010', text: 'Extended sizing launched. The full M to 10XL range debuts, setting OMNIR apart as India\'s go-to brand for bigger frames.' },
              { year: '2015', text: 'Korean and Chinese import fabrics added to the collection. International quality at accessible Indian pricing.' },
              { year: '2020', text: 'Premium Fancy Fabric collection launched. OMNIR enters the occasion-wear market with sophisticated formal and semi-formal shirts.' },
              { year: '2024', text: 'Over 10,000 customers served. Continuing the mission of making every man feel their best, regardless of size.' },
            ].map((item, i) => (
              <div key={i} className="timeline-item reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="timeline-year">{item.year}</div>
                <p className="timeline-text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 60px' }}>
            <p className="section-label reveal">Our Values</p>
            <h2 className="reveal" style={{ fontFamily: 'var(--serif)', fontSize: 48, fontWeight: 300, transitionDelay: '0.1s' }}>
              What Drives Us
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2 }}>
            {[
              { title: 'Inclusion', desc: 'Fashion should serve every body. We refuse to let size be a limitation on style or self-expression.' },
              { title: 'Quality', desc: 'Every shirt leaves our store as a statement. We only source fabrics that meet our standards, then exceed them.' },
              { title: 'Craft', desc: 'Cut and stitched with decades of knowledge. Our pattern-making accounts for the realities of the broader frame.' },
            ].map((val, i) => (
              <div key={i} className="reveal" style={{ background: i === 1 ? 'var(--text)' : 'var(--bg2)', padding: '60px 48px', transitionDelay: `${i * 0.1}s` }}>
                <div className="divider" style={{ marginBottom: 28 }}></div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 32, fontWeight: 300, color: i === 1 ? 'var(--white)' : 'var(--text)', marginBottom: 16 }}>
                  {val.title}
                </h3>
                <p style={{ fontSize: 14, lineHeight: 1.8, color: i === 1 ? 'rgba(255,255,255,0.6)' : 'var(--text2)' }}>
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
