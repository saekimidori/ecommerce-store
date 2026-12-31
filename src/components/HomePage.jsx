import { useEffect, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { saveShopQuery, getVisibleProducts } from '../utils'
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

    const [searchParams, setSearchParams] = useSearchParams()

    const search = searchParams.get('search') ?? ''
    const category = searchParams.get('category') ?? 'all'
    const sort = searchParams.get('sort') ?? ''
    const visibleCount = Number(searchParams.get('show')) || productsToShow

    function updateParams(updates) {
        setSearchParams(prev => {
            const next = new URLSearchParams(prev)
            Object.entries(updates).forEach(([key, value]) => {
                if (value === '' || value == null || value === 'all') next.delete(key)
                else next.set(key, value)
            })
            return next
        }, { replace: true })
    }

    const location = useLocation()

    useEffect(() => {
        saveShopQuery(location.search)
    }, [location.search])

    const [selectedProduct, setSelectedProduct] = useState(null)

    function handleSearchChange(value) {
        updateParams({ search: value, show: null })
    }

    function handleCategoryChange(value) {
        updateParams({ category: value, show: null })
    }

    function handleSortChange(value) {
        updateParams({ sort: value, show: null })
    }

    function handleLoadMore() {
        updateParams({ show: visibleCount + productsToShow })
    }

    function clearFilters() {
        setSearchParams({}, { replace: true })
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
                <button onClick={() => handleLoadMore(count => count + productsToShow)}>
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