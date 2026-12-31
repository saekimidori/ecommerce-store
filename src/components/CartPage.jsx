import { Link } from 'react-router-dom'
import { getShopQuery, calculateSubtotal } from '../utils'
import { QuantityControls } from './QuantityControls'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function CartPage({ cart, onUpdateQuantity, onRemoveFromCart }) {
    useDocumentTitle('Shopping Cart | Store')
    
    const subtotal = calculateSubtotal(cart)

    if (cart.length === 0) {
        return (
            <>
                <p>Your cart is empty.</p>
                <Link to={{ pathname: '/', search: getShopQuery() }} className="link-btn">Continue Shopping</Link>
            </>
        )
    }

    return (
        <>
            <h2>Shopping Cart</h2>
            <table id="cart-items">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Quantity</th>
                    </tr>
                </thead>
                <tbody>
                    {cart.map(item => (
                        <tr key={item.id} className="cart-item">
                            <td>
                                <Link to={`/product/${item.id}`}>
                                    <img src={item.thumbnail} alt={item.title} />
                                </Link>
                            </td>
                            <td>{item.title}</td>
                            <td>${item.price}</td>
                            <td>
                                <QuantityControls 
                                    quantity={item.quantity}
                                    onChange={newQty => onUpdateQuantity(item.id, newQty)}
                                />
                                <button onClick={() => onRemoveFromCart(item.id)} className="remove-btn">Remove</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr>
                        <td colSpan="2" className="total"><strong>Subtotal:</strong></td>
                        <td>${subtotal.toFixed(2)}</td>
                    </tr>
                </tfoot>
            </table>
            <div className="align-right">
                <Link to="/checkout" className="link-btn">Checkout</Link>
            </div>
            <div className="align-center">
                <Link to={{ pathname: '/', search: getShopQuery() }} className="link-btn">Continue Shopping</Link>
            </div>
        </>
    )
}