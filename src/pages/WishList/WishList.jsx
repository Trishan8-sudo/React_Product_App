import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import ProductGrid from '../../components/ProductGrid/ProductGrid'
import './Wishlist.css'

export default function Wishlist() {
  const { wishlist } = useCart()

  return (
    <div className="wishlist-page">
      <h1>Wishlist <span>({wishlist.length})</span></h1>

      {wishlist.length === 0 ? (
        <div className="empty-wish">
          <p>No saved items yet</p>
          <Link to="/products" className="btn-primary">Discover Products</Link>
        </div>
      ) : (
        <ProductGrid products={wishlist} loading={false} />
      )}
    </div>
  )
}