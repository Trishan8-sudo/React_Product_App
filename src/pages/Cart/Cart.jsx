import { Link } from 'react-router-dom'
import { FiShoppingCart, FiArrowRight } from 'react-icons/fi'
import { useCart } from '../../context/CartContext'
import CartItem from '../../components/CartItem/CartItem'
import { formatPrice, calcCartTotal } from '../../utils/helpers'
import './Cart.css'

export default function Cart() {
  const { cartItems, clearCart } = useCart()
  const subtotal = calcCartTotal(cartItems)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  if (!cartItems.length) return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      <div className="empty-cart">
        <FiShoppingCart size={48} />
        <p>Your cart is empty</p>
        <Link to="/products" className="btn-primary">Browse Products</Link>
      </div>
    </div>
  )

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart <span>({cartItems.length} item{cartItems.length !== 1 ? 's' : ''})</span></h1>
        <button className="clear-cart-btn" onClick={clearCart}>Clear Cart</button>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map(item => <CartItem key={item.id} item={item} />)}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Tax (10%)</span>
            <span>{formatPrice(tax)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <Link to="/checkout" className="btn-checkout">
            Checkout <FiArrowRight />
          </Link>
          <Link to="/products" className="btn-continue">Continue Shopping</Link>
        </div>
      </div>
    </div>
  )
}