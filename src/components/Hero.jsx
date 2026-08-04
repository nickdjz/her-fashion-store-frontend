import React from "react";
import Link from "next/link";

// Full-screen hero banner with a fashion model background image,
// a slogan, and a "Shop Now" call-to-action button.
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__overlay"></div>
      <div className="hero__content fade-in">
        <p className="hero__eyebrow">New Season Arrivals</p>
        <h1 className="hero__title">
          Wear Confidence.
          <br />
          Wear <span>Her's</span>.
        </h1>
        <p className="hero__subtitle">
          Elegant fashion, curated for the modern woman.
        </p>
        <Link href="/products" className="btn btn--gradient btn--ripple">
          Shop Now
        </Link>
      </div>
    </section>
  );
}
