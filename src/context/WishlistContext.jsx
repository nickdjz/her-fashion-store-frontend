"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// WishlistContext holds the list of product IDs a shopper has "saved" for
// later, so the Navbar, product cards/details, and the Account > Wishlist
// page can all read/update the SAME list.
const WishlistContext = createContext();

// Custom hook so components can just call useWishlist() instead of
// importing useContext + WishlistContext every time.
export function useWishlist() {
  return useContext(WishlistContext);
}

export function WishlistProvider({ children }) {
  // Load any saved wishlist from localStorage on first render, so it
  // survives a page refresh.
  const [wishlist, setWishlist] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem("hers-wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Whenever the wishlist changes, save it to localStorage.
  useEffect(() => {
    localStorage.setItem("hers-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const isWishlisted = (productId) => wishlist.includes(productId);

  // Add or remove a product ID depending on whether it's already saved.
  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const removeFromWishlist = (productId) => {
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  const value = {
    wishlist,
    isWishlisted,
    toggleWishlist,
    removeFromWishlist,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}
