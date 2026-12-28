import { useState } from 'react'
import { usePersistentState } from '../hooks/usePersistentState'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { getVisibleProducts } from '../utils'
import { Controls } from './Controls'
import { ProductCard } from './ProductCard'
import { ProductModal } from './ProductModal'

const productsToShow = 12

export function HomePage({
    products,
    cart,
    onAddToCart,
    onUpdateQuantity
}) {
    useDocumentTitle('Store | Home')

    const [visibleCount, setVisibleCount] = usePersistentState("visibleCount", productsToShow)

    const [search, setSearch] = usePersistentState("search", "")
    const [category, setCategory] = usePersistentState("category", "all")
    const [sort, setSort] = usePersistentState("sort", "default")

    const [selectedProduct, setSelectedProduct] = useState(null)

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

    function clearFilters() {
        setSearch("")
        setCategory("all")
        setVisibleCount(productsToShow)
    }

    const visibleProducts = getVisibleProducts(products, {search, category, sort})
    const shownProducts = visibleProducts.slice(0, visibleCount)
    const hasMore = visibleCount < visibleProducts.length

    return (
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
                        onAddToCart={onAddToCart}
                        onUpdateQuantity={onUpdateQuantity}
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
                onAddToCart={onAddToCart}
                onUpdateQuantity={onUpdateQuantity}
            />
            )}
        </>
    )
}