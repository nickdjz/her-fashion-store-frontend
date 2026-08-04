import React from "react";
import Link from "next/link";

// A single clickable category tile. Clicking it takes the user to the
// Products page pre-filtered to that category.
export default function Category({ name, image }) {
  return (
    <Link href={`/products?category=${encodeURIComponent(name)}`} className="category-card">
      <img src={image} alt={name} loading="lazy" />
      <div className="category-card__label">{name}</div>
    </Link>
  );
}
