import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useVersion } from '../context/VersionContext'
import './CartPage.css'

function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart()
  const { version } = useVersion()

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-container">
          <h1>Shopping Cart</h1>
          <div className="cart-empty">
            <p>🛒 Your cart is empty.</p>
            <Link to="/" className="continue-btn">Continue Shopping</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Shopping Cart</h1>
        {version === 2 && (
          <div className="version-warning">
            ⚠️ <strong>V2 Active:</strong> Cart contains backend bugs. Remove functionality removes the wrong item.
          </div>
        )}
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="cart-item-brand">{item.brand}</p>
                  <p className="cart-item-price">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>
                <div className="cart-item-controls">
                  <div className="qty-ctrl">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <p className="cart-item-subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            {version === 2 && (
              <p className="bug-note">Note: Total may be incorrect in V2 (price × qty²)</p>
            )}
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="checkout-btn">
              Proceed to Checkout
            </Link>
            <Link to="/" className="continue-link">← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage
