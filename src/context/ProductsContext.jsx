"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { strapiGet } from "../lib/strapi.js";

// ProductsContext fetches the catalog from your Strapi server once when the
// app loads. Every page reads `products` from here instead of importing a
// static file, so editing a product in the Strapi admin panel shows up
// everywhere without a code change or redeploy.
const ProductsContext = createContext();

export function useProducts() {
  return useContext(ProductsContext);
}

// Maps one Strapi "product" entry into the plain shape the rest of the app
// already expects (same field names used back when this came from
// src/data/products.js). Strapi v5's REST API returns fields flat — no
// `.attributes` wrapper like older Strapi versions used.
function mapProduct(entry) {
  return {
    id: entry.id,
    name: entry.name,
    category: entry.category,
    price: entry.price,
    rating: entry.rating,
    image: entry.image,
    description: entry.description,
    images: entry.images || [],
    sizes: entry.sizes || [],
    colors: entry.colors || [],
    stock: entry.stockCount,
    reviews: entry.reviews || [],
  };
}

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      // pagination[pageSize]=100 so all products come back in one request —
      // raise this if the catalog grows past 100 items.
      const json = await strapiGet("/api/clothes?pagination[pageSize]=100");
      setProducts((json.data || []).map(mapProduct));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Derived from whatever is actually in Strapi, so a new category shows up
  // in the filter pills automatically.
  const categories = [...new Set(products.map((p) => p.category))];

  const value = {
    products,
    categories,
    loading,
    error,
    refetch: fetchProducts,
  };

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
}
