import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useVersion } from '../context/VersionContext'
import { checkoutApi } from '../api/mockApi'
import './CheckoutPage.css'

function CheckoutPage() {
  const navigate = useNavigate()
  const { cart, clearCart } = useCart()
  const { version } = useVersion()
  const [couponCode, setCouponCode] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [orderResult, setOrderResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '', address: '', city: '', zip: '', card: ''
  })

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0)
  const tax = subtotal * 0.08
  const shipping = subtotal > 100 ? 0 : 9.99
  
  let discount = 0
  if (couponApplied && couponCode === 'DISCOUNT20') {
    if (version === 3) {
      // V3 HIDDEN BUG: applies discount to (subtotal + tax) instead of just subtotal
      // This only manifests when: same item qty>=3 exists AND coupon is DISCOUNT20
      const hasThreeOfSame = cart.some(item => item.quantity >= 3)
      if (hasThreeOfSame) {
        discount = (subtotal + tax) * 0.20  // BUG
      } else {
        discount = subtotal * 0.20
      }
    } else {
      discount = subtotal * 0.20
    }
  }
  
  const total = subtotal + tax + shipping - discount

  const handleApplyCoupon = () => {
    if (couponCode.trim() !== '') {
      setCouponApplied(true)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const result = await checkoutApi(cart, couponCode, version)
    setLoading(false)
    
    if (version === 2) {
      // V2 BUG: API returns 402 but UI shows success
      setOrderResult({ success: true, orderId: 'ORD-FAKE123' })
      clearCart()
      return
    }
    
    if (result.status === 200) {
      setOrderResult({ success: true, ...result.data })
      clearCart()
    } else {
      setOrderResult({ success: false, error: result.error })
    }
  }

  if (orderResult) {
    return (
      <div className="checkout-page">
        <div className="checkout-container">
          <div className={`order-result ${orderResult.success ? 'success' : 'error'}`}>
            {orderResult.success ? (
              <>
                <div className="result-icon">✓</div>
                <h2>Order Placed Successfully!</h2>
                <p>Order ID: <strong>{orderResult.orderId}</strong></p>
                {version === 2 && (
                  <p className="bug-hint">⚠️ Note: In V2, the backend returned 402 Payment Required but the UI showed success anyway.</p>
                )}
                <button onClick={() => navigate('/')} className="continue-btn">Continue Shopping</button>
              </>
            ) : (
              <>
                <div className="result-icon error-icon">✗</div>
                <h2>Order Failed</h2>
                <p>{orderResult.error}</p>
                <button onClick={() => setOrderResult(null)} className="continue-btn">Try Again</button>
              </>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <div className="checkout-container">
          <p>Your cart is empty. <a href="/">Go shopping</a></p>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1>Checkout</h1>
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h2>Contact Information</h2>
              {/* V1 BUG: form layout misaligned - inputs float right */}
              <div className={`form-group ${version === 1 ? 'form-group-v1' : ''}`}>
                <label>Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                  required
                  placeholder="John Doe"
                  style={version === 1 ? { float: 'right', width: '50%' } : {}}
                />
              </div>
              <div className={`form-group ${version === 1 ? 'form-group-v1' : ''}`}>
                <label>Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  required
                  placeholder="john@example.com"
                  style={version === 1 ? { float: 'right', width: '50%' } : {}}
                />
              </div>
            </div>

            <div className="form-section">
              <h2>Shipping Address</h2>
              <div className={`form-group ${version === 1 ? 'form-group-v1' : ''}`}>
                <label>Street Address</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={e => setForm({...form, address: e.target.value})}
                  required
                  placeholder="123 Main St"
                  style={version === 1 ? { float: 'right', width: '50%' } : {}}
                />
              </div>
              <div className="form-row">
                <div className={`form-group ${version === 1 ? 'form-group-v1' : ''}`}>
                  <label>City</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={e => setForm({...form, city: e.target.value})}
                    required
                    placeholder="New York"
                    style={version === 1 ? { float: 'right', width: '50%' } : {}}
                  />
                </div>
                <div className={`form-group ${version === 1 ? 'form-group-v1' : ''}`}>
                  <label>ZIP Code</label>
                  <input
                    type="text"
                    value={form.zip}
                    onChange={e => setForm({...form, zip: e.target.value})}
                    required
                    placeholder="10001"
                    style={version === 1 ? { float: 'right', width: '50%' } : {}}
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h2>Payment</h2>
              <div className={`form-group ${version === 1 ? 'form-group-v1' : ''}`}>
                <label>Card Number</label>
                <input
                  type="text"
                  value={form.card}
                  onChange={e => setForm({...form, card: e.target.value})}
                  required
                  placeholder="4242 4242 4242 4242"
                  style={version === 1 ? { float: 'right', width: '50%' } : {}}
                />
              </div>
            </div>

            <button type="submit" className="place-order-btn" disabled={loading}>
              {loading ? 'Processing...' : `Place Order - $${total.toFixed(2)}`}
            </button>
          </form>

          <div className="checkout-summary">
            <h2>Order Summary</h2>
            <div className="summary-items">
              {cart.map(item => (
                <div key={item.id} className="summary-item">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <p className="summary-item-name">{item.name}</p>
                    <p className="summary-item-qty">Qty: {item.quantity}</p>
                  </div>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="coupon-section">
              <input
                type="text"
                placeholder="Coupon code (try DISCOUNT20)"
                value={couponCode}
                onChange={e => { setCouponCode(e.target.value); setCouponApplied(false) }}
                className="coupon-input"
              />
              <button type="button" onClick={handleApplyCoupon} className="coupon-btn">
                Apply
              </button>
              {couponApplied && (
                <p className={`coupon-msg ${couponCode === 'DISCOUNT20' ? 'success' : 'error'}`}>
                  {couponCode === 'DISCOUNT20' ? '✓ 20% discount applied!' : '✗ Invalid coupon code'}
                </p>
              )}
            </div>

            <div className="price-breakdown">
              <div className="price-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="price-row">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="price-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              {discount > 0 && (
                <div className="price-row discount-row">
                  <span>Discount (DISCOUNT20)</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="price-row total-row">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage
