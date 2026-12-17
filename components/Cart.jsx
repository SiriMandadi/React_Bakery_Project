
import React, { useState } from 'react'
import './Cart.css'

function Cart({ cart, setCart }) {

  const [success, setSuccess] = useState(false)

  const increase = (id) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: (item.quantity || 1) + 1 }
        : item
    ))
  }

  const decrease = (id) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(1, (item.quantity || 1) - 1) }
        : item
    ))
  }

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity || 1), 0
  )

  const payment = () => {
    setSuccess(true)
    setCart([])
  }

  return (
    <div className="cart-page">

      {success ? (

        <div className="payment-success">
          <h1>🎉 Payment Successful!</h1>
          <h3>Thank you for shopping with SweetBliss Bakery! 💗</h3>
          <p>Your order has been placed successfully.</p>
        </div>

      ) : (

        <>
          <h1>My Shopping Cart 🛒</h1>
          <p className="cart-subtitle">
            Freshly baked happiness, just for you!
          </p>

          {cart.length === 0 ? (

            <div className="empty-cart">
              <h2>Your cart is empty! 🧁</h2>
              <p>Looks like you haven't added any delicious treats yet.</p>
            </div>

          ) : (

            <div className="cart-layout">

              <div className="cart-items">
                {cart.map(item => (
                  <div className="cart-card" key={item.id}>

                    <img src={item.image} alt={item.name} />

                    <div className="cart-details">
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                      <h4>₹{item.price}</h4>

                      <div className="cart-actions">

                        <div className="quantity-control">
                          <button
                            className="circle-btn"
                            onClick={() => decrease(item.id)}
                          >-</button>

                          <span>{item.quantity || 1}</span>

                          <button
                            className="circle-btn"
                            onClick={() => increase(item.id)}
                          >+</button>
                        </div>

                        <button
                          className="remove-btn"
                          onClick={() => removeItem(item.id)}
                        >
                          🗑 Remove
                        </button>

                      </div>
                    </div>

                    <h3 className="item-subtotal">
                      ₹{Number(item.price) * (item.quantity || 1)}
                    </h3>

                  </div>
                ))}
              </div>

              <div className="order-summary">
                <h2>Order Summary</h2>

                <div className="summary-row">
                  <span>Total Items</span>
                  <span>
                    {cart.reduce((sum, item) => sum + (item.quantity || 1), 0)}
                  </span>
                </div>

                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₹{total}</span>
                </div>

                <div className="summary-row">
                  <span>Delivery</span>
                  <span>Free</span>
                </div>

                <hr />

                <div className="summary-total">
                  <span>Total Amount</span>
                  <span>₹{total}</span>
                </div>

                <button className="checkout-btn" onClick={payment}>
                  Proceed to Pay 💳
                </button>

                <p className="delivery-note">
                  ♡ Thank you for shopping with us!
                </p>
              </div>

            </div>
          )}
        </>

      )}

    </div>
  )
}

export default Cart
