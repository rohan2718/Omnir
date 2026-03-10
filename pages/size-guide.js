import Head from 'next/head';

const SIZE_DATA = [
  { size: 'M',    chest: '38–40"', shoulder: '17"', length: '28"', sleeve: '24"' },
  { size: 'L',    chest: '40–42"', shoulder: '17.5"', length: '29"', sleeve: '24.5"' },
  { size: 'XL',   chest: '42–44"', shoulder: '18"', length: '30"', sleeve: '25"' },
  { size: '2XL',  chest: '44–46"', shoulder: '18.5"', length: '30.5"', sleeve: '25"' },
  { size: '3XL',  chest: '46–48"', shoulder: '19"', length: '31"', sleeve: '25.5"' },
  { size: '4XL',  chest: '48–50"', shoulder: '19.5"', length: '31.5"', sleeve: '25.5"' },
  { size: '5XL',  chest: '50–52"', shoulder: '20"', length: '32"', sleeve: '26"' },
  { size: '6XL',  chest: '52–54"', shoulder: '20.5"', length: '32.5"', sleeve: '26"' },
  { size: '7XL',  chest: '54–56"', shoulder: '21"', length: '33"', sleeve: '26.5"' },
  { size: '8XL',  chest: '56–58"', shoulder: '21.5"', length: '33.5"', sleeve: '26.5"' },
  { size: '9XL',  chest: '58–60"', shoulder: '22"', length: '34"', sleeve: '27"' },
  { size: '10XL', chest: '60–62"', shoulder: '22.5"', length: '34.5"', sleeve: '27"' },
];

export default function SizeGuide() {
  return (
    <>
      <Head>
        <title>Size Guide — OMNIR Shirts</title>
        <meta name="description" content="Find your perfect OMNIR shirt size. Extended range from M to 10XL with detailed measurement guide." />
      </Head>

      <div className="page-hero">
        <p className="section-label">Perfect Fit</p>
        <h1>Size <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Guide</em></h1>
        <p style={{ marginTop: 20 }}>
          Sizes M through 10XL. Crafted to honour every frame.
        </p>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, marginBottom: 80, alignItems: 'start' }}>
            <div>
              <p className="section-label reveal">How to Measure</p>
              <h2 className="reveal" style={{ fontFamily: 'var(--serif)', fontSize: 40, fontWeight: 300, marginBottom: 32, transitionDelay: '0.1s' }}>
                Your Measurements
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {[
                  {
                    label: 'Chest',
                    desc: 'Measure around the fullest part of your chest, keeping the tape horizontal. Keep one finger between the tape and your body for comfort fit.'
                  },
                  {
                    label: 'Shoulder',
                    desc: 'Measure from the tip of one shoulder to the other, across the back. This is the most critical measurement for a proper fit.'
                  },
                  {
                    label: 'Shirt Length',
                    desc: 'From the top of the shoulder to where you want the shirt to end. OMNIR shirts are cut slightly longer for untucked casual wear.'
                  },
                  {
                    label: 'Sleeve Length',
                    desc: 'From the centre back of your neck, over the shoulder, and down the arm to the wrist.'
                  }
                ].map((item, i) => (
                  <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.08}s`, borderBottom: '1px solid var(--border)', paddingBottom: 24 }}>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: 20, marginBottom: 8 }}>{item.label}</div>
                    <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7 }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal" style={{ transitionDelay: '0.2s' }}>
              <div style={{ background: 'var(--bg2)', padding: 40, marginBottom: 24 }}>
                <img
                  src="https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&q=80"
                  alt="How to measure"
                  style={{ width: '100%', height: 360, objectFit: 'cover' }}
                />
              </div>
              <div style={{ background: 'var(--text)', color: 'var(--white)', padding: '28px 32px' }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 22, marginBottom: 8 }}>Need Help?</div>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 20, lineHeight: 1.7 }}>
                  Visit our store in Ahmedabad or WhatsApp us with your measurements and we'll recommend the perfect size.
                </p>
                <a
                  href="https://wa.me/919879227570"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--gold)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}
                >
                  WhatsApp Us →
                </a>
              </div>
            </div>
          </div>

          <p className="section-label reveal">Size Chart</p>
          <h2 className="reveal" style={{ fontFamily: 'var(--serif)', fontSize: 40, fontWeight: 300, marginBottom: 40, transitionDelay: '0.1s' }}>
            All Measurements in Inches
          </h2>

          <div className="size-table-wrap reveal" style={{ transitionDelay: '0.2s' }}>
            <table className="size-table">
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Chest</th>
                  <th>Shoulder</th>
                  <th>Shirt Length</th>
                  <th>Sleeve</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_DATA.map(row => (
                  <tr key={row.size}>
                    <td style={{ fontFamily: 'var(--serif)', fontSize: 18, fontWeight: 500, color: 'var(--gold)' }}>{row.size}</td>
                    <td>{row.chest}</td>
                    <td>{row.shoulder}</td>
                    <td>{row.length}</td>
                    <td>{row.sleeve}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: 40, background: 'var(--bg2)', padding: 32, borderLeft: '3px solid var(--gold)' }}>
            <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.8 }}>
              <strong style={{ color: 'var(--text)' }}>Fit Note:</strong> OMNIR shirts are cut with a relaxed chest allowance of 2–3" 
              for comfort. If you prefer a slimmer look, size down. For layering or broader builds, size up. 
              When between sizes, we recommend sizing up for the best result.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
