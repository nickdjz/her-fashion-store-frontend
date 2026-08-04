"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CartItem from "../../components/CartItem.jsx";
import { useCart } from "../../context/CartContext.jsx";

export default function Cart() {
  const { cartItems, cartTotal } = useCart();
  const router = useRouter();

  return (
    <div className="cart-page section">
      <h1 className="section__title">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-state fade-in">
          <i className="fa-solid fa-bag-shopping"></i>
          <p>Your cart is empty.</p>
          <Link href="/products" className="btn btn--gradient btn--ripple">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item) => (
              <CartItem key={item.cartKey} item={item} />
            ))}
          </div>

          <div className="cart-summary fade-in">
            <div className="cart-summary__row cart-summary__row--total">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <p className="cart-summary__note">
              Shipping is calculated at checkout based on your delivery company.
            </p>

            <div className="cart-summary__actions">
              <Link href="/products" className="btn btn--outline btn--ripple">
                Continue Shopping
              </Link>
              <button
                className="btn btn--gradient btn--ripple"
                onClick={() => router.push("/payment")}
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
