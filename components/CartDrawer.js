import { useState } from 'react';

const cartItems = [
  {
    id: 1,
    name: 'Oxford Premium Shirt',
    variant: 'White / Size XL',
    price: 2499,
    qty: 1,
    img: 'https://images.unsplash.com/photo-1602810316498-ab67cf68c8e1?w=200&q=80'
  },
  {
    id: 2,
    name: 'Bombay Yarn Dyed',
    variant: 'Navy Blue / Size 2XL',
    price: 3199,
    qty: 1,
    img: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=200&q=80'
  }
];

export default function CartDrawer({ open, onClose }) {
  const [items, setItems] = useState(cartItems);

  const updateQty = (id, delta) => {
    setItems(prev => prev.map(item =>
      item.id === id
        ? { ...item, qty: Math.max(0, item.qty + delta) }
        : item
    ).filter(i => i.qty > 0));
  };

  const subtotal = items.reduce((acc, i) => acc + i.price * i.qty, 0);

  return (
    <>
      <div
        className={`overlay-dark ${open ? 'active' : ''}`}
        onClick={onClose}
      />
      <div className={`cart-drawer ${open ? 'open' : ''}`}>
        <div className="cart-header">
          <h3 className="cart-title">Your Bag ({items.length})</h3>
          <button className="cart-close" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="cart-body">
          {items.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text2)' }}>
              <p style={{ fontFamily: 'var(--serif)', fontSize: 22 }}>Your bag is empty</p>
              <p style={{ fontSize: 13, marginTop: 8 }}>Discover our premium collection</p>
            </div>
          )}
          {items.map(item => (
            <div key={item.id} className="cart-item">
              <img
                src={item.img}
                alt={item.name}
                className="cart-item-img"
              />
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-variant">{item.variant}</div>
                <div className="cart-item-qty">
                  <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                  <span className="qty-num">{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                </div>
              </div>
              <div className="cart-item-price">₹{(item.price * item.qty).toLocaleString()}</div>
            </div>
          ))}
        </div>

        <div className="cart-footer">
          <div className="cart-total-row">
            <span className="cart-total-label">Subtotal</span>
            <span className="cart-total-amount">₹{subtotal.toLocaleString()}</span>
          </div>
          <p style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 16 }}>
            Taxes and shipping calculated at checkout
          </p>
          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Proceed to Checkout
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
          <button
            className="btn-outline"
            style={{ width: '100%', justifyContent: 'center', marginTop: 12 }}
            onClick={onClose}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </>
  );
}
