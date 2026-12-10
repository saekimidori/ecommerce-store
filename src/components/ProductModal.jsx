import { useNavigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'

export function ProductModal({
    product, cart,
    onClose, 
    onAddToCart}) {
    const dialogRef = useRef(null)
    const navigate = useNavigate()

    const [justAddedId, setJustAddedId] = useState(null)
    const timerRef = useRef(null)

    useEffect(() => {
        const dialog = dialogRef.current
        if (dialog && !dialog.open) dialog.showModal()
    }, [])

    function showProductPage() {
        dialogRef.current.close()
        navigate(`/product/${product.id}`)
    }

    function handleAdd(product) {
        onAddToCart(product)
        setJustAddedId(product.id)
        clearTimeout(timerRef.current)
        timerRef.current = setTimeout(() => {
        setJustAddedId(null)
        }, 1500)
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
                    <button id="add-to-cart" onClick={() => handleAdd(product)}>
                        {justAddedId === product.id ? 'Added to Cart!' 
                            : cart.some(item => item.id === product.id) 
                            ? 'In Cart' 
                            : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </dialog>
    )
}