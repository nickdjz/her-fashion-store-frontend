// One-time import of the 20 products already in src/data/products.js into
// a running Strapi server. See strapi/SETUP.md for the steps before this.
//
// Usage (from the fashion_shop folder):
//   STRAPI_URL=http://localhost:1337 STRAPI_API_TOKEN=your-token node strapi/seed.mjs

import products from "../src/data/products.js";

const STRAPI_URL = process.env.STRAPI_URL || "http://localhost:1337";
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

if (!STRAPI_API_TOKEN) {
  console.error(
    "Missing STRAPI_API_TOKEN.\n" +
      "Create one in Strapi: Settings > API Tokens > Create new API Token (Full access),\n" +
      "then run: STRAPI_API_TOKEN=your-token node strapi/seed.mj",
  );
  process.exit(1);
}

async function seedOne(product) {
  const res = await fetch(`${STRAPI_URL}/api/clothes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${STRAPI_API_TOKEN}`,
    },
    body: JSON.stringify({
      data: {
        name: product.name,
        category: product.category,
        price: product.price,
        rating: product.rating,
        image: product.image,
        description: product.description,
        images: product.images || [],
        sizes: product.sizes || [],
        colors: product.colors || [],
        stockCount: product.stock,
        reviews: product.reviews || [],
        publishedAt: new Date().toISOString(), // publish immediately, not draft
      },
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error(`✗ Failed: ${product.name} (${res.status})`, text);
  } else {
    console.log(`✓ Seeded: ${product.name}`);
  }
}

async function seedAll() {
  for (const product of products) {
    await seedOne(product);
  }
  console.log(`\nDone — attempted ${products.length} products.`);
}

seedAll();
