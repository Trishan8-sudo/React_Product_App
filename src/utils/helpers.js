export const formatPrice = (price) => `$${Number(price).toFixed(2)}`

export const truncate = (str, n) => str.length > n ? str.slice(0, n) + '...' : str

export const calcCartTotal = (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0)