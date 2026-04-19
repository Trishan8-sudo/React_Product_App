import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { FiCheck } from 'react-icons/fi'
import { useCart } from '../../context/CartContext'
import { formatPrice, calcCartTotal } from '../../utils/helpers'
import './Checkout.css'

export default function Checkout() {
  const { cartItems, clearCart } = useCart()
  const navigate = useNavigate()
  const [placed, setPlaced] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', address: '', card: '' })
  const [errors, setErrors] = useState({})

  const subtotal = calcCartTotal(cartItems)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.includes('@')) e.email = 'Valid email required'
    if (!form.address.trim()) e.address = 'Address is required'
    if (form.card.replace(/\s/g, '').length !== 16) e.card = 'Enter 16-digit card number'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setPlaced(true)
    clearCart()
  }

  if (placed) return (
    <div className="checkout-page">
      <div className="order-success">
        <div className="success-icon"><FiCheck size={32} /></div>
        <h2>Order Placed!</h2>
        <p>Thanks for your order, {form.name.split(' ')[0]}! You'll receive a confirmation at {form.email}.</p>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    </div>
  )

  if (!cartItems.length) return (
    <div className="checkout-page">
      <p>Your cart is empty. <Link to="/products">Shop now</Link></p>
    </div>
  )

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      <div className="checkout-layout">
        {/* Form */}
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <h3>Shipping Details</h3>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="john@example.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Delivery Address</label>
            <input
              type="text"
              placeholder="123 Main St, City, Country"
              value={form.address}
              onChange={e => setForm({ ...form, address: e.target.value })}
              className={errors.address ? 'input-error' : ''}
            />
            {errors.address && <span className="error">{errors.address}</span>}
          </div>

          <h3 style={{ marginTop: '1.5rem' }}>Payment</h3>

          <div className="form-group">
            <label>Card Number</label>
            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              maxLength={19}
              value={form.card}
              onChange={e => {
                const v = e.target.value.replace(/\D/g, '').slice(0, 16)
                const formatted = v.replace(/(.{4})/g, '$1 ').trim()
                setForm({ ...form, card: formatted })
              }}
              className={errors.card ? 'input-error' : ''}
            />
            {errors.card && <span className="error">{errors.card}</span>}
          </div>

          <button type="submit" className="btn-place-order">Place Order — {formatPrice(total)}</button>
        </form>

        {/* Order Summary */}
        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="checkout-items">
            {cartItems.map(item => (
              <div key={item.id} className="checkout-item">
                <img src={item.image} alt={item.title} />
                <div>
                  <p className="ci-title">{item.title.slice(0, 40)}...</p>
                  <p className="ci-qty">Qty: {item.quantity}</p>
                </div>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="checkout-totals">
            <div className="t-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="t-row"><span>Tax (10%)</span><span>{formatPrice(tax)}</span></div>
            <div className="t-row total"><span>Total</span><span>{formatPrice(total)}</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}