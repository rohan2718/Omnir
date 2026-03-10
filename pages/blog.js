import Head from 'next/head';
import Link from 'next/link';

const POSTS = [
  {
    slug: 'how-to-style-big-size-shirts',
    category: 'Style Guide',
    date: 'March 2024',
    title: 'How to Style Big Size Shirts Like a Fashion Professional',
    excerpt: 'Larger frames carry clothes differently. Here\'s how to dress your proportions with confidence and elegance — without compromise.',
    img: 'https://images.unsplash.com/photo-1602810316498-ab67cf68c8e1?w=600&q=80',
    readTime: '6 min read'
  },
  {
    slug: 'cotton-vs-linen',
    category: 'Fabric Education',
    date: 'February 2024',
    title: 'Cotton vs. Linen: Which Fabric Is Right for the Indian Climate?',
    excerpt: 'Both breathe well. Both look great. But knowing the difference means choosing a shirt you\'ll love for years.',
    img: 'https://images.unsplash.com/photo-1563630423918-b58f07336ac9?w=600&q=80',
    readTime: '4 min read'
  },
  {
    slug: 'yarn-dyed-explained',
    category: 'Craft',
    date: 'January 2024',
    title: 'The Art of Yarn Dyeing: Why Bombay Yarn Dyed Shirts Outlast the Rest',
    excerpt: 'Most shirts are woven then dyed. Yarn-dyed shirts are different — and the difference shows in how they wear and age.',
    img: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=600&q=80',
    readTime: '5 min read'
  },
  {
    slug: 'korean-fabrics-omnir',
    category: 'Sourcing',
    date: 'December 2023',
    title: 'Why We Import From Korea: The Story Behind Our Premium Fabric Range',
    excerpt: 'Korean textile manufacturing has a global reputation for precision. We went to the source to understand why.',
    img: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80',
    readTime: '7 min read'
  },
  {
    slug: 'perfect-shirt-care',
    category: 'Care Guide',
    date: 'November 2023',
    title: 'How to Care for Your OMNIR Shirt: Washing, Ironing, and Storage',
    excerpt: 'A premium shirt deserves premium care. Follow these steps to keep your OMNIR looking new for years to come.',
    img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
    readTime: '3 min read'
  },
  {
    slug: 'ahmedabad-textile-heritage',
    category: 'Heritage',
    date: 'October 2023',
    title: 'Ahmedabad\'s Textile Heritage: The City That Clothed India',
    excerpt: 'From the mills of the Sabarmati to the modern workshops of Lati Bazaar — Ahmedabad\'s relationship with fabric runs deep.',
    img: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&q=80',
    readTime: '8 min read'
  },
];

export default function Blog() {
  const [featured, ...rest] = POSTS;

  return (
    <>
      <Head>
        <title>Journal — OMNIR Shirts</title>
        <meta name="description" content="Style guides, fabric education, and stories from OMNIR. The journal for men who care about how they dress." />
      </Head>

      <div className="page-hero">
        <p className="section-label">The OMNIR Journal</p>
        <h1>Style &amp; <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Craft</em></h1>
        <p style={{ marginTop: 20 }}>
          Stories, style guides, and fabric education from the makers.
        </p>
      </div>

      <section className="section">
        <div className="container">
          {/* Featured Post */}
          <div className="reveal" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, marginBottom: 80, background: 'var(--bg2)' }}>
            <div style={{ overflow: 'hidden', height: 480 }}>
              <img
                src={featured.img}
                alt={featured.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.target.style.transform = 'scale(1)'}
              />
            </div>
            <div style={{ padding: '60px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 20 }}>
                <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 500 }}>
                  {featured.category}
                </span>
                <span style={{ fontSize: 11, color: 'var(--text2)' }}>Featured</span>
              </div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: 36, fontWeight: 400, lineHeight: 1.3, marginBottom: 20 }}>
                {featured.title}
              </h2>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.8, marginBottom: 32 }}>
                {featured.excerpt}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 11, color: 'var(--text2)' }}>{featured.date} · {featured.readTime}</span>
                <Link href={`/blog/${featured.slug}`} className="blog-read-more">
                  Read Article
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="blog-grid">
            {rest.map((post, i) => (
              <div key={post.slug} className="blog-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="blog-img">
                  <img src={post.img} alt={post.title} loading="lazy" />
                </div>
                <div className="blog-meta">{post.category} · {post.date}</div>
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="blog-read-more">
                  {post.readTime}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
