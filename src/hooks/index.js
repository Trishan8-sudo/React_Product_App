import { useState, useEffect } from 'react'
import { getProducts, getCategories } from '../services/api'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    Promise.all([getProducts(), getCategories()])
      .then(([pRes, cRes]) => {
        // DummyJSON: products are in res.data.products
        setProducts(pRes.data.products)
        // DummyJSON: categories are [{slug, name, url}]
        setCategories([{ slug: 'all', name: 'All' }, ...cRes.data])
      })
      .catch(() => setError('Failed to load products'))
      .finally(() => setLoading(false))
  }, [])

  return { products, categories, loading, error }
}

export function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}