"use client";

import React from "react";
import Link from "next/link";
import Hero from "../components/Hero.jsx";
import Category from "../components/Category.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { useProducts } from "../context/ProductsContext.jsx";

// Map each category name to a representative image for the featured grid.
const categoryImages = {
  Jeans: "https://i.pinimg.com/control1/1200x/67/dc/91/67dc91d74cb94a037e2b643a04e89643.jpg",
  Skirts: "https://i.pinimg.com/control1/1200x/c1/a7/23/c1a723887ee8d34b100bc3a12579de1f.jpg",
  Dresses: "https://i.pinimg.com/1200x/c0/4f/46/c04f466bde51bd6920e2068596e4cfb8.jpg",
  Pants: "https://i.pinimg.com/1200x/be/cd/4d/becd4d60da1ddd6c8e55ddd5b7efaf33.jpg",
  "T-Shirts": "https://i.pinimg.com/control1/1200x/b6/f2/a3/b6f2a37524879de921ad563e0f82a8f1.jpg",
};

export default function Home() {
  const { products, categories, loading } = useProducts();
  // "Best sellers" = the 8 highest-rated products across the catalog.
  const bestSellers = [...products].sort((a, b) => b.rating - a.rating).slice(0, 8);

  return (
    <div className="home-page">
      <Hero />

      {/* Featured Categories */}
      <section className="section">
        <h2 className="section__title">Shop by Category</h2>
        <div className="category-grid">
          {categories.map((cat) => (
            <Category key={cat} name={cat} image={categoryImages[cat]} />
          ))}
        </div>
      </section>

      {/* Best Selling Products */}
      <section className="section section--tinted">
        <h2 className="section__title">Best Sellers</h2>
        <p className="section__subtitle">Loved by our customers, again and again.</p>
        <div className="product-grid">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="section__cta">
          <Link href="/products" className="btn btn--outline btn--ripple">
            View All Products
          </Link>
        </div>
      </section>

      {/* Promotional Discount Banner */}
      <section className="promo-banner fade-in">
        <div className="promo-banner__content">
          <h2>Season Sale — Up to 30% Off</h2>
          <p>Use code <strong>HERS30</strong> at checkout. Limited time only.</p>
          <Link href="/products" className="btn btn--gradient btn--ripple">
            Grab the Deal
          </Link>
        </div>
      </section>
    </div>
  );
}
