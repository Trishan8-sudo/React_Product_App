import { Link, useLocation } from 'react-router-dom'
import { FiShoppingCart, FiHeart, FiShoppingBag } from 'react-icons/fi'
import { useCart } from '../../context/CartContext'
import './Navbar.css'

export default function Navbar() {
  const { cartCount, wishlist } = useCart()
  const { pathname } = useLocation()

  const links = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
  ]

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <FiShoppingBag /> ShopLite
      </Link>
      <div className="navbar-links">
        {links.map(l => (
          <Link key={l.to} to={l.to} className={pathname === l.to ? 'active' : ''}>
            {l.label}
          </Link>
        ))}
      </div>
      <div className="navbar-icons">
        <Link to="/wishlist" className="icon-btn">
          <FiHeart />
          {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
        </Link>
        <Link to="/cart" className="icon-btn">
          <FiShoppingCart />
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  )
}