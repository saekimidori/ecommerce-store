import { useNavigate } from 'react-router-dom'
import { useEffect, useRef } from 'react'

export function ProductModal({product, onClose, onAddToCart}) {
    const dialogRef = useRef(null)
    const navigate = useNavigate()

    useEffect(() => {
        const dialog = dialogRef.current
        if (dialog && !dialog.open) dialog.showModal()
    }, [])

    function showProductPage() {
        dialogRef.current.close()
        navigate(`/product/${product.id}`)
    }

    return (
        <dialog 
            id="product-modal"
            ref={dialogRef}
            onClose={onClose}
            onClick={event => {
                if (event.target === dialogRef.current) dialogRef.current.close()
            }}
        >
            <button id="close-modal" type="button" onClick={onClose}>x</button>
            <div id="product-details">
                <img src={product.images[0]} alt={product.title} />
                <h2>{product.title}</h2>
                <p className="price">${product.price}</p>
                <p><strong>Rating:</strong> {product.rating}</p>
                <p>{product.availabilityStatus}</p>
                <p>{product.shippingInformation}</p>
                <p>{product.description}</p>
                <div className="card-actions">
                    <button id="view-product-page" onClick={showProductPage}>
                        View Product Page
                    </button>
                    <button id="add-to-cart" onClick={() => onAddToCart(product)}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </dialog>
    )
}