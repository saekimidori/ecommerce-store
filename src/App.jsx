import { Routes, Route, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getProducts } from './api'
import { HomePage } from './components/HomePage'
import { ProductPage } from './components/ProductPage'
import { CartPage } from './components/CartPage'
import { CheckoutPage } from './components/CheckoutPage'

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cart')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Something went wrong: {error}</p>

  function addToCart(product) {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id)
      if (existing) {
        return prevCart.map(item =>
          item.id === product.id ? {...item, quantity: item.quantity + 1} : item)
      }
      return [...prevCart, {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity: 1
      }]
    })
  }

  function updateQuantity(id, quantity) {
    if (quantity < 1) return removeFromCart(id)
    setCart(prevCart => 
      prevCart.map(item => item.id === id ? {...item, quantity} : item)
    )
  }

  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(item => item.id !== id)) 
  }

  function restoreToCart(item, index) {
    setCart(prev => {
      if (prev.some(i => i.id === item.id)) return prev
      const next = [...prev]
      next.splice(Math.min(index, next.length), 0, item)
      return next
    })
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  function clearCart() {
    setCart([])
  }

  return (
    <>
      <header>
        <h1>Welcome to Our E-commerce Store</h1>
          <nav>
            <Link to="/cart" className="cart-link">
              <i className="fa-solid fa-cart-shopping"></i> ({cartCount})
            </Link>
          </nav>
      </header>

      <main>
        <Routes>
          <Route 
            path="/" 
            element={
              <HomePage 
                products={products}
                cart={cart}
                onAddToCart={addToCart}
                onUpdateQuantity={updateQuantity}
                onRemoveFromCart={removeFromCart}
              />
            }
          />

          <Route
            path="/product/:id"
            element={
              <>
                <div id="full-product-details">
                    <ProductPage 
                      cart={cart}
                      onAddToCart={addToCart}
                      onUpdateQuantity={updateQuantity}
                      onRemoveFromCart={removeFromCart}
                    />
                </div>
              </>
            }
          />

          <Route
            path="/cart"
            element={
              <>
                <CartPage 
                  cart={cart}
                  onRemoveFromCart={removeFromCart}
                  onUpdateQuantity={updateQuantity}
                  onRestore={restoreToCart}
                />
              </>
            }
          />

          <Route
            path="/checkout"
            element={
              <>
                <CheckoutPage 
                  cart={cart}
                  onClearCart={clearCart}
                />
              </>
            }
          />
        </Routes>
      </main>
    </>
  )
}