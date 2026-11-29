import { useEffect, useState } from 'react'
import { getProducts } from './api'
import { getVisibleProducts } from './utils'
import { Controls } from './components/Controls'
import { ProductCard } from './components/ProductCard'

export default function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const [sort, setSort] = useState("default")

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Something went wrong: {error}</p>

  const visibleProducts = getVisibleProducts(products, {search, category, sort})

  function clearFilters() {
    setSearch("")
    setCategory("all")
  }

  return (
    <>
      <header>
        <h1>Welcome to Our E-commerce Store</h1>
      </header>

      <Controls 
        products={products}
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        onClear={clearFilters}
        sort={sort}
        onSortChange={setSort}
      />
    
      <main>
        <div id="product-container">
          {visibleProducts.length === 0 ? 
            <p>No products match your search.</p> : 
            <ProductCard products={visibleProducts}/>
          }
        </div>

        <div id="full-product-details">
        </div>

        <dialog id="product-modal">
            <button id="close-modal" type="button">x</button>
            <div id="product-details"></div>
        </dialog>
      </main>
    </>
  )
}