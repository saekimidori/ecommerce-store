import { useEffect, useRef } from 'react'

export function ProductModal({product, onClose}) {
    const dialogRef = useRef(null)

    useEffect(() => {
        const dialog = dialogRef.current
        if (dialog && !dialog.open) dialog.showModal()
    }, [])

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
                    <button id="view-full-details">View Full Details</button>
                    <button id="add-to-cart">Add to Cart</button>
                </div>
            </div>
        </dialog>
    )
}