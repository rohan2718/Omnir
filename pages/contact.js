import Head from 'next/head';
import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <>
      <Head>
        <title>Contact — OMNIR Shirts</title>
        <meta name="description" content="Visit OMNIR in Ahmedabad or get in touch online. Premium shirts, expert fitting advice, and personal service." />
      </Head>

      <div className="page-hero">
        <p className="section-label">Get in Touch</p>
        <h1><em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Contact</em> Us</h1>
        <p style={{ marginTop: 20 }}>
          Visit our store or reach out. We're here to help you find the perfect fit.
        </p>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <div>
              <p className="section-label reveal">Send a Message</p>
              <h2 className="reveal" style={{ fontFamily: 'var(--serif)', fontSize: 40, fontWeight: 300, marginBottom: 40, transitionDelay: '0.1s' }}>
                We'd Love<br />to Hear From You
              </h2>

              {sent ? (
                <div style={{ background: 'var(--bg2)', padding: '48px 40px', textAlign: 'center', borderTop: '3px solid var(--gold)' }}>
                  <p style={{ fontFamily: 'var(--serif)', fontSize: 28, marginBottom: 12 }}>Thank you</p>
                  <p style={{ fontSize: 14, color: 'var(--text2)' }}>We'll respond within 24 hours.</p>
                </div>
              ) : (
                <form className="contact-form reveal" onSubmit={handleSubmit} style={{ transitionDelay: '0.2s' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                    <div className="form-group">
                      <label>Your Name *</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        required
                        placeholder="Raj Patel"
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        required
                        placeholder="raj@example.com"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div className="form-group">
                    <label>Subject *</label>
                    <select
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="sizing">Sizing & Fitting Advice</option>
                      <option value="order">Order Enquiry</option>
                      <option value="wholesale">Wholesale / Bulk Order</option>
                      <option value="custom">Custom Tailoring</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Message *</label>
                    <textarea
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      required
                      placeholder="Tell us how we can help..."
                    />
                  </div>
                  <button type="submit" className="btn-primary" style={{ marginTop: 8 }}>
                    Send Message
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <line x1="22" y1="2" x2="11" y2="13"/>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                  </button>
                </form>
              )}
            </div>

            {/* Info */}
            <div>
              <p className="section-label reveal">Store Information</p>
              <h2 className="reveal" style={{ fontFamily: 'var(--serif)', fontSize: 40, fontWeight: 300, marginBottom: 40, transitionDelay: '0.1s' }}>
                Find Us<br />in Ahmedabad
              </h2>

              <div className="contact-info">
                {[
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                      </svg>
                    ),
                    label: 'Our Store',
                    value: '2388 Swaminarayan Mandir Road\nOld City, Lati Bazaar\nKalupur, Ahmedabad 380001\nGujarat, India'
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 10.5 19.79 19.79 0 0 1 1.61 1.87 2 2 0 0 1 3.59 0h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 14.92v2z"/>
                      </svg>
                    ),
                    label: 'Call or WhatsApp',
                    value: '+91 98792 27570'
                  },
                  {
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                      </svg>
                    ),
                    label: 'Store Hours',
                    value: 'Monday – Saturday: 10:00 AM – 9:00 PM\nSunday: 11:00 AM – 7:00 PM'
                  }
                ].map((item, i) => (
                  <div key={i} className="contact-detail reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                    <div className="contact-icon">{item.icon}</div>
                    <div>
                      <div style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text2)', marginBottom: 6 }}>{item.label}</div>
                      <div style={{ fontSize: 14, lineHeight: 1.8, whiteSpace: 'pre-line', color: 'var(--text)' }}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-map reveal" style={{ transitionDelay: '0.3s' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.3!2d72.596!3d23.027!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84fed39c8e25%3A0x1!2sLati+Bazaar%2C+Kalupur%2C+Ahmedabad!5e0!3m2!1sen!2sin!4v1"
                  title="OMNIR Store Location"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section style={{ background: '#25D366', padding: '60px 0', textAlign: 'center' }}>
        <div className="container">
          <h3 style={{ fontFamily: 'var(--serif)', fontSize: 32, fontWeight: 300, color: 'var(--white)', marginBottom: 12 }}>
            Prefer WhatsApp?
          </h3>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 28 }}>
            Send us your measurements and we'll help you choose the right size.
          </p>
          <a
            href="https://wa.me/919879227570"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '14px 36px', background: 'var(--white)', color: '#25D366', fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
