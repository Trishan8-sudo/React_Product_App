import axios from 'axios'

const BASE_URL = 'https://dummyjson.com'

const api = axios.create({ baseURL: BASE_URL })

export const getProducts = () => api.get('/products?limit=100')
export const getProductById = (id) => api.get(`/products/${id}`)
export const getCategories = () => api.get('/products/categories')
export const getProductsByCategory = (slug) => api.get(`/products/category/${slug}?limit=100`)