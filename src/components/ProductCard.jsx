"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { setBuyNowItem } from "../lib/buyNow.js";

// Displays a single product: image, name, category, price, rating and
// two actions — Add to Cart and Buy Now. Lifts on hover via CSS.
// The image/name link through to the full Product Details page.
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const router = useRouter();

  const outOfStock = product.stock === 0;

  const handleAddToCart = () => {
    if (outOfStock) return;
    addToCart(product, 1);
  };

  // "Buy Now" skips the cart and sends the shopper straight to Payment
  // with just this one product, pre-filled as the order summary.
  const handleBuyNow = () => {
    if (outOfStock) return;
    setBuyNowItem({ ...product, quantity: 1 });
    router.push("/payment");
  };

  // Render star rating (full/half/empty) from a numeric rating like 4.6
  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (product.rating >= i) stars.push(<i key={i} className="fa-solid fa-star"></i>);
      else if (product.rating >= i - 0.5) stars.push(<i key={i} className="fa-solid fa-star-half-stroke"></i>);
      else stars.push(<i key={i} className="fa-regular fa-star"></i>);
    }
    return stars;
  };

  return (
    <div className="product-card fade-in">
      <Link href={`/products/${product.id}`} className="product-card__image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-card__category-tag">{product.category}</span>
        {outOfStock && <span className="product-card__stock-tag">Out of Stock</span>}
        <button
          type="button"
          className={`product-card__wishlist ${isWishlisted(product.id) ? "is-active" : ""}`}
          aria-label={isWishlisted(product.id) ? "Remove from wishlist" : "Add to wishlist"}
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
        >
          <i className={isWishlisted(product.id) ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
        </button>
      </Link>

      <div className="product-card__body">
        <Link href={`/products/${product.id}`} className="product-card__name-link">
          <h3 className="product-card__name">{product.name}</h3>
        </Link>

        <div className="product-card__rating">
          {renderStars()}
          <span>({product.rating})</span>
        </div>

        <p className="product-card__price">${Number(product.price).toFixed(2)}</p>

        <div className="product-card__actions">
          <button
            className="btn btn--outline btn--ripple"
            onClick={handleAddToCart}
            disabled={outOfStock}
          >
            <i className="fa-solid fa-cart-plus"></i> Add to Cart
          </button>
          <button
            className="btn btn--gradient btn--ripple"
            onClick={handleBuyNow}
            disabled={outOfStock}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
