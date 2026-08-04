"use client";

import React from "react";
import Link from "next/link";
import ProductCard from "../../../components/ProductCard.jsx";
import { useProducts } from "../../../context/ProductsContext.jsx";
import { useWishlist } from "../../../context/WishlistContext.jsx";

// "Wishlist" tab of the Account dashboard — every product the shopper has
// tapped the heart icon on, anywhere in the app.
export default function AccountWishlist() {
  const { products } = useProducts();
  const { wishlist } = useWishlist();

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  if (savedProducts.length === 0) {
    return (
      <div className="account-panel">
        <h2>Wishlist</h2>
        <div className="empty-state fade-in">
          <i className="fa-regular fa-heart"></i>
          <p>You haven't saved any products yet.</p>
          <Link href="/products" className="btn btn--gradient btn--ripple">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="account-panel">
      <h2>Wishlist</h2>
      <div className="product-grid">
        {savedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
