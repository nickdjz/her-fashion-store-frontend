"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import ProductCard from "../../../components/ProductCard.jsx";
import { useProducts } from "../../../context/ProductsContext.jsx";
import { useCart } from "../../../context/CartContext.jsx";
import { useWishlist } from "../../../context/WishlistContext.jsx";
import { useRecentlyViewed } from "../../../context/RecentlyViewedContext.jsx";
import { setBuyNowItem } from "../../../lib/buyNow.js";

// Renders star icons (full/half/empty) for any numeric rating like 4.6.
function StarRating({ rating }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push(<i key={i} className="fa-solid fa-star"></i>);
    else if (rating >= i - 0.5) stars.push(<i key={i} className="fa-solid fa-star-half-stroke"></i>);
    else stars.push(<i key={i} className="fa-regular fa-star"></i>);
  }
  return <span className="star-rating">{stars}</span>;
}

export default function ProductDetails() {
  const { id } = useParams();
  const router = useRouter();
  const { products, loading } = useProducts();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addRecentlyViewed } = useRecentlyViewed();

  // Products come from Strapi (see ProductsContext), keyed off the
  // [id] route param.
  const product = useMemo(
    () => products.find((p) => String(p.id) === id),
    [products, id]
  );

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState("");

  // Reset all the "which variant/image is picked" state whenever the
  // shopper navigates to a *different* product (not just re-renders).
  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
    if (product) {
      setSelectedSize(product.sizes?.[0] || null);
      setSelectedColor(product.colors?.[0]?.name || null);
      addRecentlyViewed(product.id);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [products, product]);

  if (loading) {
    return (
      <div className="product-details-page section">
        <div className="empty-state fade-in">
          <p>Loading product…</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-details-page section">
        <div className="empty-state fade-in">
          <i className="fa-solid fa-triangle-exclamation"></i>
          <p>We couldn't find that product.</p>
          <Link href="/products" className="btn btn--gradient btn--ripple">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  const handleQuantityChange = (delta) => {
    setQuantity((prev) => {
      const next = prev + delta;
      if (next < 1) return 1;
      if (next > product.stock) return product.stock;
      return next;
    });
  };

  const handleAddToCart = () => {
    if (outOfStock) return;
    addToCart(product, quantity, { size: selectedSize, color: selectedColor });
    setAddedMessage("Added to your cart!");
    setTimeout(() => setAddedMessage(""), 2200);
  };

  const handleBuyNow = () => {
    if (outOfStock) return;
    setBuyNowItem({
      ...product,
      quantity,
      size: selectedSize,
      color: selectedColor,
    });
    router.push("/payment");
  };

  const reviews = product.reviews || [];
  const reviewCount = reviews.length;

  return (
    <div className="product-details-page section">
      {/* Breadcrumb */}
      <nav className="breadcrumb fade-in" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/products">Products</Link>
        <span>/</span>
        <Link href={`/products?category=${encodeURIComponent(product.category)}`}>
          {product.category}
        </Link>
        <span>/</span>
        <span className="breadcrumb__current">{product.name}</span>
      </nav>

      <div className="product-details fade-in">
        {/* ---------- Image gallery ---------- */}
        <div className="product-details__gallery">
          <div className="product-details__main-image">
            <img src={product.images[activeImage]} alt={product.name} />
            {outOfStock && <span className="product-card__stock-tag">Out of Stock</span>}
          </div>
          {product.images.length > 1 && (
            <div className="product-details__thumbs">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  className={`product-details__thumb ${i === activeImage ? "active" : ""}`}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Show image ${i + 1}`}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ---------- Info panel ---------- */}
        <div className="product-details__info">
          <span className="product-details__category">{product.category}</span>
          <h1 className="product-details__name">{product.name}</h1>

          <div className="product-details__rating-row">
            <StarRating rating={product.rating} />
            <span>{Number(product.rating).toFixed(1)}</span>
            {reviewCount > 0 && (
              <a href="#reviews" className="product-details__review-link">
                ({reviewCount} review{reviewCount !== 1 ? "s" : ""})
              </a>
            )}
          </div>

          <p className="product-details__price">${Number(product.price).toFixed(2)}</p>

          <p className="product-details__description">{product.description}</p>

          {/* Stock availability */}
          <p className={`product-details__stock ${outOfStock ? "is-out" : lowStock ? "is-low" : "is-in"}`}>
            {outOfStock ? (
              <><i className="fa-solid fa-circle-xmark"></i> Out of stock</>
            ) : lowStock ? (
              <><i className="fa-solid fa-triangle-exclamation"></i> Only {product.stock} left in stock</>
            ) : (
              <><i className="fa-solid fa-circle-check"></i> In stock ({product.stock} available)</>
            )}
          </p>

          {/* Size selector */}
          {product.sizes?.length > 0 && (
            <div className="product-details__option-group">
              <span className="product-details__option-label">
                Size: <strong>{selectedSize}</strong>
              </span>
              <div className="product-details__sizes">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`size-pill ${selectedSize === size ? "active" : ""}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color selector */}
          {product.colors?.length > 0 && (
            <div className="product-details__option-group">
              <span className="product-details__option-label">
                Color: <strong>{selectedColor}</strong>
              </span>
              <div className="product-details__colors">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`color-swatch ${selectedColor === color.name ? "active" : ""}`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={color.name}
                    title={color.name}
                    onClick={() => setSelectedColor(color.name)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity selector */}
          <div className="product-details__option-group">
            <span className="product-details__option-label">Quantity</span>
            <div className="cart-item__qty product-details__qty">
              <button
                aria-label="Decrease quantity"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1 || outOfStock}
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                aria-label="Increase quantity"
                onClick={() => handleQuantityChange(1)}
                disabled={outOfStock || quantity >= product.stock}
              >
                +
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="product-details__actions">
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
            <button
              type="button"
              className={`product-details__wishlist-btn ${isWishlisted(product.id) ? "is-active" : ""}`}
              onClick={() => toggleWishlist(product.id)}
              aria-label={isWishlisted(product.id) ? "Remove from wishlist" : "Add to wishlist"}
            >
              <i className={isWishlisted(product.id) ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
            </button>
          </div>

          {addedMessage && <p className="product-details__added-msg fade-in">{addedMessage}</p>}
        </div>
      </div>

      {/* ---------- Ratings & reviews ---------- */}
      <div id="reviews" className="product-reviews fade-in">
        <h2 className="section__title section__title--left">Customer Reviews</h2>

        {reviewCount === 0 ? (
          <p className="product-reviews__empty">This product doesn't have any reviews yet.</p>
        ) : (
          <>
            <div className="product-reviews__summary">
              <span className="product-reviews__summary-score">{Number(product.rating).toFixed(1)}</span>
              <div>
                <StarRating rating={product.rating} />
                <p>Based on {reviewCount} review{reviewCount !== 1 ? "s" : ""}</p>
              </div>
            </div>

            <div className="product-reviews__list">
              {reviews.map((review) => (
                <div className="review-card fade-in" key={review.id}>
                  <div className="review-card__header">
                    <span className="review-card__author">{review.author}</span>
                    <span className="review-card__date">{review.date}</span>
                  </div>
                  <StarRating rating={review.rating} />
                  <p className="review-card__comment">{review.comment}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* ---------- Related products ---------- */}
      {relatedProducts.length > 0 && (
        <div className="related-products fade-in">
          <h2 className="section__title section__title--left">You May Also Like</h2>
          <div className="product-grid">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
