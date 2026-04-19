import './Filters.css'

const PRICE_RANGES = [
  { label: 'All Prices', value: 'all' },
  { label: 'Under $20', value: '0-20' },
  { label: '$20 – $100', value: '20-100' },
  { label: '$100 – $500', value: '100-500' },
  { label: '$500+', value: '500-99999' },
]

const SORT_OPTIONS = [
  { label: 'Default', value: 'default' },
  { label: 'Price: Low → High', value: 'price-asc' },
  { label: 'Price: High → Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating' },
]

export default function Filters({ categories, activeCategory, onCategory, priceRange, onPrice, sort, onSort }) {
  return (
    <aside className="filters">
      <div className="filter-section">
        <h4>Categories</h4>
        <ul>
          {/* DummyJSON categories: {slug, name} objects */}
          {categories.map(cat => (
            <li key={cat.slug}>
              <button
                className={activeCategory === cat.slug ? 'active' : ''}
                onClick={() => onCategory(cat.slug)}
              >
                {cat.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-section">
        <h4>Price Range</h4>
        <ul>
          {PRICE_RANGES.map(r => (
            <li key={r.value}>
              <button
                className={priceRange === r.value ? 'active' : ''}
                onClick={() => onPrice(r.value)}
              >
                {r.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-section">
        <h4>Sort By</h4>
        <select value={sort} onChange={e => onSort(e.target.value)}>
          {SORT_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    </aside>
  )
}