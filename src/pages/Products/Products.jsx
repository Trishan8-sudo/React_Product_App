import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProducts, useDebounce } from '../../hooks'
import SearchBar from '../../components/SearchBar/SearchBar'
import Filters from '../../components/Filters/Filters'
import ProductGrid from '../../components/ProductGrid/ProductGrid'
import './Products.css'

export default function Products() {
  const { products, categories, loading, error } = useProducts()
  const [searchParams] = useSearchParams()

  const [search, setSearch] = useState('')
  const [priceRange, setPriceRange] = useState('all')
  const [sort, setSort] = useState('default')

  // Read activeCategory FROM the URL param so clicking Home category cards works
  const urlCat = searchParams.get('cat') || 'all'
  const [activeCategory, setActiveCategory] = useState(urlCat)

  // Sync activeCategory when URL param changes (e.g. navigating from Home)
  useEffect(() => {
    setActiveCategory(urlCat)
  }, [urlCat])

  const debouncedSearch = useDebounce(search, 400)

  const filtered = useMemo(() => {
    let list = [...products]

    if (activeCategory !== 'all') {
      list = list.filter(p => p.category === activeCategory)
    }

    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase()
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.brand && p.brand.toLowerCase().includes(q))
      )
    }

    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number)
      list = list.filter(p => p.price >= min && p.price <= max)
    }

    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    else if (sort === 'rating') list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))

    return list
  }, [products, activeCategory, debouncedSearch, priceRange, sort])

  if (error) return <div className="error-msg">{error}</div>

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Products</h1>
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Category Tabs */}
      <div className="category-tabs">
        {categories.map(cat => (
          <button
            key={cat.slug}
            className={activeCategory === cat.slug ? 'active' : ''}
            onClick={() => setActiveCategory(cat.slug)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="products-body">
        <Filters
          categories={categories}
          activeCategory={activeCategory}
          onCategory={setActiveCategory}
          priceRange={priceRange}
          onPrice={setPriceRange}
          sort={sort}
          onSort={setSort}
        />
        <div className="products-main">
          <p className="results-count">{filtered.length} product{filtered.length !== 1 ? 's' : ''} found</p>
          <ProductGrid products={filtered} loading={loading} />
        </div>
      </div>
    </div>
  )
}