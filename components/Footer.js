import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="nav-logo">OMNIR<span style={{color:'var(--gold)'}}>.</span></span>
            <p>
              Crafted for presence. Designed for stature. Since 2001, we've been 
              dressing men of substance in premium shirts that honour the bigger frame.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link" aria-label="Instagram">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="WhatsApp">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><Link href="/collection">All Shirts</Link></li>
              <li><Link href="/collection?cat=cotton">Cotton Collection</Link></li>
              <li><Link href="/collection?cat=bombay">Bombay Yarn Dyed</Link></li>
              <li><Link href="/collection?cat=premium">Premium Fabrics</Link></li>
              <li><Link href="/size-guide">Big Size Shirts</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Information</h4>
            <ul>
              <li><Link href="/story">Our Story</Link></li>
              <li><Link href="/size-guide">Size Guide</Link></li>
              <li><Link href="/blog">Journal</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><a href="#">Wholesale</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="tel:+919879227570" style={{lineHeight:1.6}}>+91 98792 27570</a>
              </li>
              <li>
                <span style={{fontSize:13, color:'rgba(255,255,255,0.5)', lineHeight:1.7, display:'block'}}>
                  2388 Swaminarayan Mandir Road<br />
                  Old City, Lati Bazaar<br />
                  Kalupur, Ahmedabad 380001
                </span>
              </li>
              <li>
                <a href="https://wa.me/919879227570">WhatsApp Us</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} OMNIR Shirts. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Shipping Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
