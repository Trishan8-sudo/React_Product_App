import ProductCard from '../ProductCard/ProductCard'
import './ProductGrid.css'

export default function ProductGrid({ products, loading }) {
  if (loading) return (
    <div className="grid-skeleton">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton-img" />
          <div className="skeleton-line" />
          <div className="skeleton-line short" />
        </div>
      ))}
    </div>
  )

  if (!products.length) return (
    <div className="empty-state">
      <p>No products found.</p>
    </div>
  )

  return (
    <div className="product-grid">
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  )
}