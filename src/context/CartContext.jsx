import { createContext, useContext, useState, useEffect } from 'react'
import { toast } from 'react-toastify'

const CartContext = createContext()

// Helper to load from localStorage safely
function loadFromStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch {
    return fallback
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => loadFromStorage('cart', []))
  const [wishlist, setWishlist] = useState(() => loadFromStorage('wishlist', []))

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems))
  }, [cartItems])

  // Persist wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const addToCart = (product) => {
    setCartItems(prev => {
      const exists = prev.find(i => i.id === product.id)
      if (exists) {
        toast.info(`${product.title.slice(0, 20)}... quantity updated`)
        return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      }
      toast.success('Added to cart!')
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(i => i.id !== id))
    toast.error('Removed from cart')
  }

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) { removeFromCart(id); return }
    setCartItems(prev => prev.map(i => i.id === id ? { ...i, quantity } : i))
  }

  const clearCart = () => setCartItems([])

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(i => i.id === product.id)
      if (exists) {
        toast.info('Removed from wishlist')
        return prev.filter(i => i.id !== product.id)
      }
      toast.success('Added to wishlist!')
      return [...prev, product]
    })
  }

  const isInWishlist = (id) => wishlist.some(i => i.id === id)
  const cartCount = cartItems.reduce((s, i) => s + i.quantity, 0)

  return (
    <CartContext.Provider value={{
      cartItems, wishlist, addToCart, removeFromCart,
      updateQuantity, clearCart, toggleWishlist, isInWishlist, cartCount
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)