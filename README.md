# E-commerce Store

An app that allows you to search for products and add items to the cart.

Tax rates are for visual purposes only, hold a static rate of 8% and does not take into account tax exempt items such as groceries.

## Live Demo

[See live demo](https://ecommerce-store-oaox.onrender.com)

The first load after a quiet period can take up to a minute.

## Features

- View products with prices and ratings
- Search, filter by category and sort by name, price and ratings
- Clear search and category filter using Clear button
- View stock and shipment status with product's description in product modal
- Load more button with product load status on pages that have more than 12 products
- View full product details page from product modal, which includes additional information, such as:
    - Stock amount
    - Brand (if available)
    - SKU and Barcode
    - Warranty
    - Return policy
    - Customer reviews including date, stars and reviewer name
- Add items to cart from main page, product modal and product pages
- Add to Cart label changes when item is added to cart and if item is already in cart
- Shopping cart page show product thumbnail, name, price, quantity and total price
- Adjust quantity of items by 1 using `-` / `+` or remove them from cart page
- Cart is stored in local storage, so it survives refresh
- See the subtotal of items on the cart page
- At checkout:
    - Fill out Full name, Email, Street Address, City and Zip code on the checkout form
    - See order summary with item thumbnail, quantity and total for each
    - See subtotal, tax, shipping, and order total
    - Shipping shows Free with orders over $50, otherwise a flat rate
    - Removing item from cart shows Toast notification, allowing Undo for a brief time
- Placing order shows the total order amount and that an e-mail confirmation will be sent. No order submission or e-mail will actually be sent
- Dynamic page titles
- Filters stay in URL
- Back to Products and Continue Shopping buttons on product, cart and checkout pages return to products with search and filter queries intact


## Tech Stack
- **Frontend:** React, built with Vite
- **Backend:** Node.js

## Future Improvements
- Reduce repetition on cart controls (add, update, remove)
- Wishlist/favorites
- Login
- Backend for products, carts and orders
- Order history page