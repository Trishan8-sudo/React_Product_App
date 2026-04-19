import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { useProducts } from '../../hooks'
import ProductGrid from '../../components/ProductGrid/ProductGrid'
import './Home.css'

export default function Home() {
  const { products, loading } = useProducts()
  const featured = products.slice(0, 8)

  // Use real DummyJSON category slugs
  const categories = [
    { name: 'Smartphones', emoji: '📱', slug: 'smartphones' },
    { name: 'Laptops', emoji: '💻', slug: 'laptops' },
    { name: 'Fragrances', emoji: '🌸', slug: 'fragrances' },
    { name: 'Skin Care', emoji: '✨', slug: 'skin-care' },
    { name: 'Groceries', emoji: '🛒', slug: 'groceries' },
    { name: 'Furniture', emoji: '🛋️', slug: 'furniture' },
    { name: "Men's Shirts", emoji: '👔', slug: 'mens-shirts' },
    { name: "Women's Bags", emoji: '👜', slug: 'womens-bags' },
  ]

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Products<br />You'll Love</h1>
          <p>Browse thousands of items across electronics, clothing, beauty, and more.</p>
          <Link to="/products" className="hero-btn">
            Shop Now <FiArrowRight />
          </Link>
        </div>
        <div className="hero-visual">
          <div className="hero-badge">New Arrivals</div>
          <div className="hero-circle" />
        </div>
      </section>

      {/* Categories */}
      <section className="home-section">
        <div className="section-header">
          <h2>Shop by Category</h2>
        </div>
        <div className="category-grid">
          {categories.map(c => (
            <Link key={c.slug} to={`/products?cat=${c.slug}`} className="category-card">
              <span className="cat-emoji">{c.emoji}</span>
              <span>{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="home-section">
        <div className="section-header">
          <h2>Featured Products</h2>
          <Link to="/products" className="see-all">See all <FiArrowRight /></Link>
        </div>
        <ProductGrid products={featured} loading={loading} />
      </section>
    </div>
  )
}