"use client";

import React from "react";
import Link from "next/link";
import ProductCard from "../../../components/ProductCard.jsx";
import { useProducts } from "../../../context/ProductsContext.jsx";
import { useRecentlyViewed } from "../../../context/RecentlyViewedContext.jsx";

// "Recently Viewed" tab of the Account dashboard — products the shopper
// has opened on the Product Details page, most recent first.
export default function AccountRecentlyViewed() {
  const { products } = useProducts();
  const { recentlyViewed, clearRecentlyViewed } = useRecentlyViewed();

  const viewedProducts = recentlyViewed
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  if (viewedProducts.length === 0) {
    return (
      <div className="account-panel">
        <h2>Recently Viewed</h2>
        <div className="empty-state fade-in">
          <i className="fa-solid fa-clock-rotate-left"></i>
          <p>Products you view will show up here.</p>
          <Link href="/products" className="btn btn--gradient btn--ripple">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="account-panel">
      <div className="account-panel__header">
        <h2>Recently Viewed</h2>
        <button className="btn btn--outline btn--ripple" onClick={clearRecentlyViewed}>
          Clear History
        </button>
      </div>
      <div className="product-grid">
        {viewedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
