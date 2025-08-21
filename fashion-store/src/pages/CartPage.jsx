import React from 'react'
import { Link } from 'react-router-dom'

export default function CartPage({ cart = [], removeFromCart, updateQty }) {
  const subtotal = cart.reduce((s, p) => s + (p.price * (p.qty || 1)), 0)

  return (
    <div className="cart container">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/products" className="btn">Browse Products</Link>
        </div>
      ) : (
        <div className="cart-grid">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.img} alt={item.title} />
                <div className="info">
                  <h4>{item.title}</h4>
                  <p>₹{item.price}</p>
                  <div className="qty">
                    <button onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}>-</button>
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={e => updateQty(item.id, Math.max(1, Number(e.target.value) || 1))}
                    />
                    <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  </div>
                  <button className="link-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <aside className="summary">
            <h3>Order Summary</h3>
            <p>Items: {cart.reduce((s, p) => s + (p.qty || 1), 0)}</p>
            <p>Subtotal: <strong>₹{subtotal}</strong></p>
            <Link to="/checkout" className="btn primary">Proceed to Checkout</Link>
          </aside>
        </div>
      )}
    </div>
  )
}
