import '../styles/globals.css';
import { useState, useEffect } from 'react';
import Nav from '../components/Nav';
import CartDrawer from '../components/CartDrawer';
import Footer from '../components/Footer';

export default function App({ Component, pageProps }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Custom cursor
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    const follower = document.createElement('div');
    follower.className = 'cursor-follower';
    document.body.appendChild(cursor);
    document.body.appendChild(follower);

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    };

    const animate = () => {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove);
    animate();

    // Reveal on scroll
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const observeReveal = () => {
      document.querySelectorAll('.reveal, .reveal-left').forEach(el => {
        revealObserver.observe(el);
      });
    };

    // Re-observe after navigation
    const mutObs = new MutationObserver(observeReveal);
    mutObs.observe(document.body, { childList: true, subtree: true });
    observeReveal();

    return () => {
      window.removeEventListener('mousemove', onMove);
      if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
      if (follower.parentNode) follower.parentNode.removeChild(follower);
      revealObserver.disconnect();
      mutObs.disconnect();
    };
  }, []);

  if (!mounted) return null;

  return (
    <>
      <Nav cartCount={2} onCartOpen={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <main>
        <Component {...pageProps} />
      </main>
      <Footer />
    </>
  );
}
