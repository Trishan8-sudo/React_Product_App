import { Link } from 'react-router-dom'
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi'
import { FaHeart } from 'react-icons/fa'
import { useCart } from '../../context/CartContext'
import { formatPrice, truncate } from '../../utils/helpers'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart()

  // DummyJSON uses `thumbnail`, rating is a plain number, stock instead of count
  const image = product.thumbnail || product.image
  const rating = typeof product.rating === 'object' ? product.rating?.rate : product.rating
  const reviewCount = product.stock ?? product.rating?.count ?? 0

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="card-image-wrap">
        <img src={image} alt={product.title} loading="lazy" />
      </Link>
      <button
        className="wishlist-btn"
        onClick={() => toggleWishlist(product)}
        title="Toggle wishlist"
      >
        {isInWishlist(product.id) ? <FaHeart style={{ color: '#ef4444' }} /> : <FiHeart />}
      </button>

      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <Link to={`/products/${product.id}`} className="card-title">
          {truncate(product.title, 50)}
        </Link>
        <div className="card-meta">
          <div className="card-rating">
            <FiStar fill="#f59e0b" stroke="#f59e0b" size={13} />
            <span>{rating ?? '—'}</span>
            <span className="review-count">({reviewCount})</span>
          </div>
          <span className="card-price">{formatPrice(product.price)}</span>
        </div>
        <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
          <FiShoppingCart size={14} /> Add to Cart
        </button>
      </div>
    </div>
  )
}