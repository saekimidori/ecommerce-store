import { useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { AddToCartButton } from "./AddToCartButton"

export function ProductModal({
    product, 
    cart,
    onClose, 
    onAddToCart,
    onUpdateQuantity}) {
    const dialogRef = useRef(null)

    const navigate = useNavigate()
    const location = useLocation()

    useEffect(() => {
        const dialog = dialogRef.current
        if (dialog && !dialog.open) dialog.showModal()
    }, [])

    function showProductPage() {
        dialogRef.current.close()
        navigate(`/product/${product.id}`, { state: { from: location.search } })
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
                    <AddToCartButton 
                        product={product}
                        cart={cart}
                        onAddToCart={onAddToCart}
                        onUpdateQuantity={onUpdateQuantity}
                    />
                </div>
            </div>
        </dialog>
    )
}