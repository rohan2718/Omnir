import Head from 'next/head';
import Link from 'next/link';

const POSTS = {
  'how-to-style-big-size-shirts': {
    title: 'How to Style Big Size Shirts Like a Fashion Professional',
    category: 'Style Guide',
    date: 'March 2024',
    readTime: '6 min read',
    img: 'https://images.unsplash.com/photo-1602810316498-ab67cf68c8e1?w=1200&q=80',
    content: `
      Wearing a bigger size doesn't mean you have to settle for less style. In fact, broader frames 
      carry well-cut shirts with a natural authority that slimmer builds often can't achieve.
      
      The key is proportion. With our extended sizes at OMNIR, every shirt is cut to maintain 
      the right shoulder-to-chest ratio, ensuring the garment falls correctly without pulling 
      or bunching.
      
      Here are our top tips for styling OMNIR shirts:
      
      Tuck or Leave It Out? — For sizes up to 3XL, an untucked OMNIR shirt worn over flat-front 
      trousers creates a clean, modern silhouette. For 4XL and above, a half-tuck or full tuck 
      into well-fitted trousers tends to look more polished.
      
      Collar Choice — Our mandarin collar shirts create a vertical line that elongates the upper 
      body. For casual occasions, an open button-down collar with no tie reads as effortlessly 
      sophisticated.
      
      Fabric for the Season — In summer, reach for our 100% cotton or linen range. In cooler 
      months, the Bombay Yarn Dyed fabrics offer warmth without weight.
    `
  }
};

export async function getStaticPaths() {
  return {
    paths: Object.keys(POSTS).map(slug => ({ params: { slug } })),
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const post = POSTS[params.slug] || null;
  return { props: { post, slug: params.slug } };
}

export default function BlogPost({ post }) {
  if (!post) return null;

  return (
    <>
      <Head>
        <title>{post.title} — OMNIR Journal</title>
      </Head>

      <div style={{ paddingTop: 'var(--nav-height)' }}>
        <div style={{ height: '60vh', position: 'relative', overflow: 'hidden' }}>
          <img src={post.img} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }} />
          <div style={{ position: 'absolute', bottom: 60, left: 0, right: 0 }} className="container">
            <p style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16 }}>{post.category}</p>
            <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 300, color: 'var(--white)', maxWidth: 720, lineHeight: 1.2 }}>
              {post.title}
            </h1>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 16 }}>{post.date} · {post.readTime}</p>
          </div>
        </div>

        <section className="section">
          <div className="container" style={{ maxWidth: 740, margin: '0 auto' }}>
            <Link href="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text2)', marginBottom: 48 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 12H5M12 5l-7 7 7 7"/>
              </svg>
              Back to Journal
            </Link>
            {post.content.trim().split('\n\n').map((para, i) => (
              <p key={i} style={{ fontFamily: i === 0 ? 'var(--serif)' : 'var(--sans)', fontSize: i === 0 ? 20 : 15, lineHeight: 1.9, color: i === 0 ? 'var(--text)' : 'var(--text2)', marginBottom: 24 }}>
                {para.trim()}
              </p>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
