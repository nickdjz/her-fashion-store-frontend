"use client";

import React from "react";
import { useCart } from "../context/CartContext.jsx";

// A single row in the Cart page: image, name, quantity +/- selector,
// line total, and a remove button.
export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item fade-in">
      <img src={item.image} alt={item.name} className="cart-item__image" />

      <div className="cart-item__info">
        <h4>{item.name}</h4>
        <p className="cart-item__category">{item.category}</p>
        {(item.size || item.color) && (
          <p className="cart-item__variant">
            {item.size && <span>Size: {item.size}</span>}
            {item.size && item.color && <span> · </span>}
            {item.color && <span>Color: {item.color}</span>}
          </p>
        )}
        <p className="cart-item__price">${item.price.toFixed(2)}</p>
      </div>

      <div className="cart-item__qty">
        <button
          aria-label="Decrease quantity"
          onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
          disabled={item.quantity <= 1}
        >
          −
        </button>
        <span>{item.quantity}</span>
        <button
          aria-label="Increase quantity"
          onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
        >
          +
        </button>
      </div>

      <p className="cart-item__subtotal">${(item.price * item.quantity).toFixed(2)}</p>

      <button
        className="cart-item__remove"
        onClick={() => removeFromCart(item.cartKey)}
        aria-label="Remove item"
      >
        <i className="fa-solid fa-trash"></i>
      </button>
    </div>
  );
}
