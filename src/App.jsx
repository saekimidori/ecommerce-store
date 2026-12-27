import { Routes, Route, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getProducts } from './api'
import { getVisibleProducts } from './utils'
import { Controls } from './components/Controls'
import { ProductCard } from './components/ProductCard'
import { ProductModal } from './components/ProductModal'
import { ProductPage } from './components/ProductPage'
import { CartPage } from './components/CartPage'
import { CheckoutPage } from './components/CheckoutPage'

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const productsToShow = 12
  const [visibleCount, setVisibleCount] = useState(productsToShow)

  function usePersistentState(key, initialValue) {
    const [value, setValue] = useState(() => {
      try {
        const saved = localStorage.getItem(key)
        return saved !== null ? JSON.parse(saved) : initialValue
      } catch {
        return initialValue
      }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore write errors
    }
  }, [key, value])

  return [value, setValue]
  }

  const [search, setSearch] = usePersistentState("search", "")
  const [category, setCategory] = usePersistentState("category", "all")
  const [sort, setSort] = usePersistentState("sort", "default")

  function handleSearchChange(value) {
    setSearch(value)
    setVisibleCount(productsToShow)
  }

  function handleCategoryChange(value) {
    setCategory(value)
    setVisibleCount(productsToShow)
  }

  function handleSortChange(value) {
    setSort(value)
    setVisibleCount(productsToShow)
  }

  const [selectedProduct, setSelectedProduct] = useState(null)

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

  const visibleProducts = getVisibleProducts(products, {search, category, sort})
  const shownProducts = visibleProducts.slice(0, visibleCount)
  const hasMore = visibleCount < visibleProducts.length

  function clearFilters() {
    setSearch("")
    setCategory("all")
    setVisibleCount(productsToShow)
  }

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

  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(item => item.id !== id)) 
  }

  function updateQuantity(id, quantity) {
    if (quantity < 1) return removeFromCart(id)
    setCart(prevCart => 
      prevCart.map(item => item.id === id ? {...item, quantity} : item)
    )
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
              <>
                <Controls 
                  products={products}
                  search={search}
                  onSearchChange={handleSearchChange}
                  category={category}
                  onCategoryChange={handleCategoryChange}
                  onClear={clearFilters}
                  sort={sort}
                  onSortChange={handleSortChange}
                />
              
              
                <div id="product-container">
                  {visibleProducts.length === 0 ? 
                    <p>No products match your search.</p> : 
                      <ProductCard 
                        products={shownProducts} 
                        onViewDetails={setSelectedProduct} 
                        cart={cart}
                        onAddToCart={addToCart}
                        onUpdateQuantity={updateQuantity}
                      />
                  }
                </div>
                <div className="load-more">
                  <p role="status">Showing {shownProducts.length} of {visibleProducts.length} products</p>
                  {hasMore && (
                    <button onClick={() => setVisibleCount(count => count + productsToShow)}>
                      Load More
                    </button>
                  )}
                </div>

                {selectedProduct && (
                  <ProductModal
                    product={selectedProduct}
                    cart={cart}
                    onClose={() => setSelectedProduct(null)}
                    onAddToCart={addToCart}
                    onUpdateQuantity={updateQuantity}
                  />
                )}
              </>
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