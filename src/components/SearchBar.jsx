"use client";

import React, { useState } from "react";

// A small controlled input. Calls onSearch(term) on every keystroke so
// whoever uses it (Navbar, Products page) can filter instantly as the
// user types — no submit button required.
export default function SearchBar({ onSearch, placeholder = "Search products..." }) {
  const [term, setTerm] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setTerm(value);
    onSearch(value);
  };

  return (
    <div className="search-bar">
      <i className="fa-solid fa-magnifying-glass search-bar__icon"></i>
      <input
        type="text"
        value={term}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label="Search products"
      />
    </div>
  );
}
