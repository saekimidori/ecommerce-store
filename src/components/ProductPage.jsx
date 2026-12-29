import { useEffect, useState } from 'react'
import { getProduct } from '../api'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatCategory } from '../utils'
import { AddToCartButton } from './AddToCartButton'

export function ProductPage({
    cart, 
    onAddToCart,
    onUpdateQuantity
}) {
    const { id } = useParams()
    const navigate = useNavigate()
    const location = useLocation()

    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useDocumentTitle(product ? `${product.title} | Store` : 'Loading... | Store')

    useEffect(() => {
        getProduct(id)
            .then(setProduct)
            .catch(err => setError(err.message))
            .finally(() => setLoading(false))
    }, [id])

    if (loading) return <p>Loading...</p>
    if (error) return <p>Something went wrong: {error}</p>
    if (!product) return <p>Product not found.</p>

    function handleBack() {
        const from = location.state?.from ?? ''
        navigate({ pathname: '/', search: from })
    }

    return (
        <>
            <h2>{product.title}</h2>
            <div className="align-right">
                <button className="link-btn" onClick={handleBack}>Back to Products</button>
            </div>
            <div id="full-product-info">
                <div id="product-images">
                    <ul>
                        {product.images.map(image => 
                            (<li key={image}>
                                <img src={image} alt={product.title} />
                            </li>))}
                    </ul>
                </div>
                <div id="product-info">
                    <p className="price">${product.price}</p>
                    <p><strong>Category:</strong> {formatCategory(product.category)}</p>
                    <p><strong>Rating:</strong> {product.rating}</p>
                    <p>{product.availabilityStatus}: {product.stock}</p>
                    <p>{product.shippingInformation}</p>
                    <h3>Description</h3>
                    <p>{product.description}</p>

                    <h4>Specifications</h4>
                    <p><strong>Brand:</strong> {product.brand ? product.brand : 'Not specified'}</p>
                    <p><strong>SKU:</strong> {product.sku}</p>
                    <p><strong>Barcode:</strong> {product.meta.barcode}</p>
                    <p><strong>Warranty:</strong> {product.warrantyInformation}</p>
                    <p><strong>Returns:</strong> {product.returnPolicy}</p>

                    <AddToCartButton 
                        product={product}
                        cart={cart}
                        onAddToCart={onAddToCart}
                        onUpdateQuantity={onUpdateQuantity}
                    />
                </div>
            </div>
            <h4>Customer Reviews</h4>
            <div id="customer-reviews">
                {product.reviews && product.reviews.length > 0 ?
                    product.reviews.map((review, index) => (
                        <div className="review" key={index}>
                            <span className="review-date">{new Date(review.date).toLocaleDateString()}</span>
                            <p>
                                <strong>{review.reviewerName}</strong> - 
                                <span>{'★'.repeat(review.rating)}{('☆'.repeat(5 - review.rating))}</span>
                            </p>
                        <p>"{review.comment}"</p>
                        </div>
                    )) :
                    <p>No reviews available.</p>
                }
            </div>
        </>
    )
}