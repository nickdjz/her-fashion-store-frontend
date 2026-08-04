"use client";

import React, { useState, useEffect, useMemo, useRef, Suspense } from "react";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import ProductCard from "../../components/ProductCard.jsx";
import { useProducts } from "../../context/ProductsContext.jsx";

// Next.js requires any component that calls useSearchParams() to be
// wrapped in a Suspense boundary, since reading the URL's query string
// opts a page out of static rendering. The actual page logic lives in
// ProductsContent below; this default export just adds that boundary.
export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="products-page section"><p className="no-results">Loading…</p></div>}>
      <ProductsContent />
    </Suspense>
  );
}

function ProductsContent() {
  const { products, categories, loading, error } = useProducts();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  // Local UI state, seeded from the URL (so links like /products?category=Jeans work)
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [activeCategory, setActiveCategory] = useState(searchParams.get("category") || "All");
  const [sortBy, setSortBy] = useState("default");
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef(null);

  const sortOptions = [
    { value: "default", label: "Sort: Featured" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "name-asc", label: "Name: A-Z" },
  ];
  const activeSortLabel = sortOptions.find((o) => o.value === sortBy)?.label;

  // Close the sort dropdown when clicking anywhere outside it.
  useEffect(() => {
    const onClickOutside = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setSortOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  // Keep the URL in sync with the current search box value (nice for sharing/bookmarking).
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm) params.set("search", searchTerm);
    if (activeCategory !== "All") params.set("category", activeCategory);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, activeCategory]);

  // Also sync the OTHER way: if the URL's ?search= changes from outside this
  // page (e.g. typing in the navbar's search bar while already on /products),
  // pick that up too. Without this, the navbar search only works the first
  // time you land on this page, not on later keystrokes.
  useEffect(() => {
    const urlSearch = searchParams.get("search") || "";
    if (urlSearch !== searchTerm) setSearchTerm(urlSearch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Recompute the visible list whenever search / filter / sort changes.
  const visibleProducts = useMemo(() => {
    let list = [...products];

    if (activeCategory !== "All") {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term)
      );
    }

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sortBy === "name-asc") list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [searchTerm, activeCategory, sortBy, products]);

  return (
    <div className="products-page section">
      <h1 className="section__title">All Products</h1>

      {/* Search + Sort controls */}
      <div className="products-toolbar">
        <div className="search-bar search-bar--page">
          <i className="fa-solid fa-magnifying-glass search-bar__icon"></i>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name or category..."
          />
        </div>

        <div className="sort-dropdown" ref={sortRef}>
          <button
            type="button"
            className="sort-select"
            onClick={() => setSortOpen((prev) => !prev)}
            aria-haspopup="listbox"
            aria-expanded={sortOpen}
          >
            <span>{activeSortLabel}</span>
            <i className={`fa-solid fa-chevron-down sort-select__caret ${sortOpen ? "is-open" : ""}`}></i>
          </button>

          {sortOpen && (
            <ul className="sort-dropdown__menu fade-in" role="listbox">
              {sortOptions.map((opt) => (
                <li key={opt.value}>
                  <button
                    type="button"
                    className={sortBy === opt.value ? "active" : ""}
                    onClick={() => {
                      setSortBy(opt.value);
                      setSortOpen(false);
                    }}
                  >
                    {opt.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Category filter pills */}
      <div className="category-filters">
        <button
          className={`filter-pill ${activeCategory === "All" ? "active" : ""}`}
          onClick={() => setActiveCategory("All")}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-pill ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results */}
      {loading ? (
        <p className="no-results">Loading products…</p>
      ) : error ? (
        <p className="no-results">Couldn't load products: {error}</p>
      ) : visibleProducts.length > 0 ? (
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="no-results">No products found</p>
      )}
    </div>
  );
}
