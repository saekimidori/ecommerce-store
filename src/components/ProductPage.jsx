import { useEffect, useState, useRef } from 'react'
import { getProduct } from '../api'
import { useParams, Link } from 'react-router-dom'

export function ProductPage({cart, onAddToCart}) {
    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const [justAddedId, setJustAddedId] = useState(null)
    const timerRef = useRef(null)

    useEffect(() => {
        getProduct(id)
            .then(setProduct)
            .catch(err => setError(err.message))
            .finally(() => setLoading(false))
    }, [id])

    if (loading) return <p>Loading...</p>
    if (error) return <p>Something went wrong: {error}</p>
    if (!product) return <p>Product not found.</p>

    function handleAdd(product) {
      onAddToCart(product)
      setJustAddedId(product.id)
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        setJustAddedId(null)
      }, 1500)
    }

    return (
        <>
            <h2>{product.title}</h2>
            <div className="align-right">
                <Link to="/" className="link-btn">Back to Products</Link>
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
                    <p><strong>Category:</strong> {product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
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

                    <button className="add-to-cart" onClick={() => handleAdd(product)}>
                        {justAddedId === product.id ? 'Added to Cart!' 
                            : cart.some(item => item.id === product.id) 
                            ? 'In Cart' 
                            : 'Add to Cart'}
                    </button>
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