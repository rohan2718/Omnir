import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Nav({ cartCount = 2, onCartOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [router.pathname]);

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <div
            className="nav-hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span style={{ width: mobileOpen ? '0' : '24px', opacity: mobileOpen ? 0 : 1 }}></span>
            <span style={{ transform: mobileOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none' }}></span>
            <span style={{ transform: mobileOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }}></span>
          </div>

          <Link href="/" className="nav-logo">
            OMNIR<span>.</span>
          </Link>

          <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
            <li><Link href="/" className={router.pathname === '/' ? 'active' : ''}>Home</Link></li>
            <li><Link href="/collection" className={router.pathname === '/collection' ? 'active' : ''}>Collection</Link></li>
            <li><Link href="/story" className={router.pathname === '/story' ? 'active' : ''}>Our Story</Link></li>
            <li><Link href="/size-guide" className={router.pathname === '/size-guide' ? 'active' : ''}>Size Guide</Link></li>
            <li><Link href="/blog" className={router.pathname === '/blog' ? 'active' : ''}>Journal</Link></li>
            <li><Link href="/contact" className={router.pathname === '/contact' ? 'active' : ''}>Contact</Link></li>
          </ul>

          <div className="nav-actions">
            <button className="nav-icon" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
            <button className="nav-icon" onClick={onCartOpen} aria-label="Cart">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
