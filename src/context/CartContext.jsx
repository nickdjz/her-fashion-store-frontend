"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// CartContext holds the shopping cart so the Navbar (item count), Cart page,
// and Payment page can all read/update the SAME cart data.
const CartContext = createContext();

// Custom hook so components can just call useCart() instead of importing
// useContext + CartContext every time.
export function useCart() {
  return useContext(CartContext);
}

// Two cart rows count as "the same line item" only if the product AND the
// chosen size/color match — e.g. a Small in Black is separate from a
// Medium in Black. This key is what ties a row together across
// add/update/remove.
const makeCartKey = (productId, size, color) =>
  `${productId}::${size || "-"}::${color || "-"}`;

export function CartProvider({ children }) {
  // Try to load a saved cart from localStorage on first render,
  // so the cart survives a page refresh.
  const [cartItems, setCartItems] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem("hers-cart");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Whenever the cart changes, save it to localStorage.
  useEffect(() => {
    localStorage.setItem("hers-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Add a product to the cart. `options` can include a chosen size/color
  // (from the Product Details page); plain product-card adds just omit
  // them. If the same product+size+color combo already exists, its
  // quantity is increased instead of adding a duplicate row.
  const addToCart = (product, quantity = 1, options = {}) => {
    const { size, color } = options;
    const cartKey = makeCartKey(product.id, size, color);

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity, size, color, cartKey }];
    });
  };

  // Remove a specific line item (product + size + color combo) entirely.
  const removeFromCart = (cartKey) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  // Increase / decrease the quantity of a specific cart line item.
  const updateQuantity = (cartKey, newQuantity) => {
    if (newQuantity < 1) return; // never go below 1, use remove instead
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Empty the entire cart (used after a successful order).
  const clearCart = () => setCartItems([]);

  // Total number of items in the cart (for the navbar badge).
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Total price of everything in the cart.
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
