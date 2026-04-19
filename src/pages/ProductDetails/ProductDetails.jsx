import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FiStar, FiShoppingCart, FiHeart, FiArrowLeft } from 'react-icons/fi'
import { FaHeart } from 'react-icons/fa'
import { getProductById } from '../../services/api'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/helpers'
import './ProductDetails.css'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImg, setActiveImg] = useState(0)
  const [qty, setQty] = useState(1)
  const { addToCart, toggleWishlist, isInWishlist } = useCart()

  useEffect(() => {
    setLoading(true)
    getProductById(id)
      .then(r => setProduct(r.data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div className="details-page">
      <div className="details-skeleton">
        <div className="sk-img" />
        <div className="sk-body">
          <div className="sk-line" />
          <div className="sk-line short" />
          <div className="sk-line short" />
        </div>
      </div>
    </div>
  )

  if (!product) return <div className="details-page"><p>Product not found.</p></div>

  // DummyJSON: images array + thumbnail, rating is plain number
  const images = product.images?.length ? product.images : [product.thumbnail]
  const rating = typeof product.rating === 'object' ? product.rating?.rate : product.rating
  const reviewCount = product.stock ?? 0

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product)
  }

  return (
    <div className="details-page">
      <Link to="/products" className="back-link"><FiArrowLeft /> Back to Products</Link>

      <div className="details-card">
        <div className="details-left">
          <div className="details-image-wrap">
            <img src={images[activeImg]} alt={product.title} />
          </div>
          {images.length > 1 && (
            <div className="thumb-row">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt=""
                  className={activeImg === i ? 'active' : ''}
                  onClick={() => setActiveImg(i)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="details-info">
          <span className="details-category">{product.category}</span>
          {product.brand && <span className="details-brand"> · {product.brand}</span>}
          <h1>{product.title}</h1>

          <div className="details-rating">
            {Array.from({ length: 5 }).map((_, i) => (
              <FiStar key={i}
                fill={i < Math.round(rating ?? 0) ? '#f59e0b' : 'none'}
                stroke="#f59e0b"
                size={16}
              />
            ))}
            <span>{rating}</span>
            <span className="review-count">({reviewCount} in stock)</span>
          </div>

          <p className="details-price">
            {formatPrice(product.price)}
            {product.discountPercentage > 0 && (
              <span className="discount-badge">-{Math.round(product.discountPercentage)}%</span>
            )}
          </p>

          <p className="details-desc">{product.description}</p>

          {product.availabilityStatus && (
            <p className={`stock-status ${product.availabilityStatus === 'In Stock' ? 'in-stock' : 'low-stock'}`}>
              {product.availabilityStatus}
            </p>
          )}

          <div className="details-actions">
            <div className="qty-control">
              <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => q + 1)}>+</button>
            </div>
            <button className="btn-cart" onClick={handleAddToCart}>
              <FiShoppingCart /> Add to Cart
            </button>
            <button className="btn-wish" onClick={() => toggleWishlist(product)}>
              {isInWishlist(product.id) ? <FaHeart style={{ color: '#ef4444' }} /> : <FiHeart />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}