import { Link } from 'react-router-dom'

export function CartPage({ cart, onRemoveFromCart, onUpdateQuantity }) {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

    if (cart.length === 0) {
        return (
            <>
                <p>Your cart is empty.</p>
                <Link to="/">Continue Shopping</Link>
            </>
        )
    }

    return (
        <>
            <h2>Shopping Cart</h2>
            {cart.map(item => (
                <div key={item.id} className="cart-item">
                    <img src={item.thumbnail} alt={item.title} />
                    <span>{item.title}</span>
                    <span>${item.price}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                    <button onClick={() => onRemoveFromCart(item.id)}>Remove</button>
                </div>
            ))}
            <p><strong>Total: ${total.toFixed(2)}</strong></p>
            <Link to="/">Continue Shopping</Link>
        </>
    )
}