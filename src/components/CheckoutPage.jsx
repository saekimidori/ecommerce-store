import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getShopQuery, calculateSubtotal, calculateTax, calculateShipping } from '../utils'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const fields = [
    { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
    { name: 'address', label: 'Street address', type: 'text', autoComplete: 'street-address' },
    { name: 'city', label: 'City', type: 'text', autoComplete: 'address-level2' },
    { name: 'zip', label: 'ZIP code', type: 'text', autoComplete: 'postal-code' }
]

const emptyForm = { name: '', email: '', address: '', city: '', zip: '' }

export function CheckoutPage({ cart, onClearCart }) {
    useDocumentTitle('Checkout | Store')
    
    const [form, setForm] = useState(emptyForm)
    const [errors, setErrors] = useState({})
    const [order, setOrder] = useState(null)

    const subtotal = calculateSubtotal(cart)
    const tax = calculateTax(subtotal)
    const shipping = calculateShipping(subtotal)
    const total = subtotal + tax

    function handleChange(e) {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    function validate() {
        const newErrors = {}
        if (!form.name.trim()) newErrors.name = 'Name is required'
        if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Enter a valid email'
        if (!form.address.trim()) newErrors.address = 'Address is required'
        if (!form.city.trim()) newErrors.city = 'City is required'
        if (!/^\d{5}$/.test(form.zip)) newErrors.zip = 'Enter a 5-digit ZIP code'
        return newErrors
    }

    function handleSubmit(e) {
        e.preventDefault()
        const newErrors = validate()
        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) return

        // This is where orders will be sent to a backend
        setOrder({ email: form.email, total })
        onClearCart()
    }

    if (order) {
        return (
            <>
                <h2>Thank you for your order!</h2>
                <p>Total: ${order.total.toFixed(2)}. A confirmation will be sent to {order.email}.</p>
                <Link to="/" className="link-btn">Continue shopping</Link>
            </>
        )
    }

    if (cart.length === 0) {
        return (
            <>
                <p>Your cart is empty.</p>
                <Link to="/" className="btn">Continue shopping</Link>
            </>
        )
    }

    return (
        <>
            <h2>Checkout</h2>
            <div id="checkout">
                <div id="checkout-form-wrapper">
                    <form onSubmit={handleSubmit} noValidate>
                        {fields.map(field => (
                        <div id="checkout-form" key={field.name} className="form-field">
                            <label htmlFor={field.name}>{field.label}</label>
                            <input
                                id={field.name}
                                name={field.name}
                                type={field.type}
                                autoComplete={field.autoComplete}
                                value={form[field.name]}
                                onChange={handleChange}
                            />
                            {errors[field.name] && <p className="error">{errors[field.name]}</p>}
                        </div>
                        ))}
                        <button type="submit">Place Order</button>
                    </form>
                </div>
                <div id="cart-summary">
                    <h4>Order Summary</h4>
                    {cart.map(item => (
                        <div id="item-summary" key={item.id}>
                            <img src={item.thumbnail} alt={item.title} />
                            <div id="summary-info">
                                <p>{item.title} x {item.quantity}</p>
                                <p>${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        </div>
                    ))}
                    <p>Subtotal: ${subtotal.toFixed(2)}</p>
                    <p>Tax: ${tax.toFixed(2)}</p>
                    <p>Shipping: {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</p>
                    <p><strong>Total:</strong> ${total.toFixed(2)}</p>
                    <Link to={{ pathname: '/', search: getShopQuery() }} className="link-btn">Continue Shopping</Link>
                </div>
            </div>
        </>
    )
}