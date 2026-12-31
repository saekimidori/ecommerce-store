const SHOP_QUERY_KEY = 'shopQuery'

export function saveShopQuery(search) {
  try {
    sessionStorage.setItem(SHOP_QUERY_KEY, search)
  } catch {
    // storage blocked; ignore
  }
}

export function getShopQuery() {
  try {
    return sessionStorage.getItem(SHOP_QUERY_KEY) ?? ''
  } catch {
    return ''
  }
}

const WORD_FIXES = {
  mens: "men's",
  womens: "women's"
}

export function formatCategory(slug) {
  return slug
    .split('-')
    .map(word => {
      const fixed = WORD_FIXES[word] ?? word
      return fixed.charAt(0).toUpperCase() + fixed.slice(1)
    })
    .join(' ')
}

const comparators = {
  name: (a, b) => a.title.localeCompare(b.title),
  "price-low-high": (a, b) => a.price - b.price,
  "price-high-low": (a, b) => b.price - a.price,
  "rating-high-low": (a, b) => b.rating - a.rating,
  "rating-low-high": (a, b) => a.rating - b.rating
}

export function getVisibleProducts(products, {search, category, sort}) {
    const query = search.trim().toLowerCase()
    const result = products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(query)
      const matchesCategory = category === "all" || product.category === category
      
      return matchesSearch && matchesCategory
    })
    const compare = comparators[sort]
    if (compare) result.sort(compare)
    return result
}

export const TAX_RATE = 0.08 // placeholder: 8%

export function calculateSubtotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

export function calculateTax(subtotal, rate = TAX_RATE) {
  return Math.round(subtotal * rate * 100) / 100
}

export const FLAT_SHIPPING = 5.99
export const FREE_SHIPPING_THRESHOLD = 50

export function calculateShipping(subtotal) {
  if (subtotal === 0) return 0
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0
  return FLAT_SHIPPING
}