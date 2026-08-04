// Central product data source for the whole app.
// Every page (Home, Products, Cart, Payment, Product Details) reads from this
// single array, so adding/editing a product only needs to happen in one place.
//
// Fields:
//   image     - primary/listing image
//   images    - gallery images shown on the Product Details page
//   sizes     - available sizes for this product
//   colors    - available color swatches ({ name, hex })
//   stock     - units currently in stock (0 = out of stock)
//   reviews   - customer reviews ({ id, author, rating, date, comment })

const products = [
  // ---------- Jeans ----------
  {
    id: 1,
    name: "Straight Leg Leopard Jeans",
    category: "Jeans",
    price: 12,
    rating: 4.6,
    image: "https://i.pinimg.com/control1/736x/2d/87/84/2d87848024ac4e0917c0fc749f1ec134.jpg",
    description: "EZwear Plus Size Loose Straight Leg Leopard Print All Cotton Jeans.",
    images: [
      "https://i.pinimg.com/control1/736x/2d/87/84/2d87848024ac4e0917c0fc749f1ec134.jpg"
    ],
    sizes: [
      "24",
      "26",
      "28",
      "30",
      "32"
    ],
    colors: [
      {
        name: "Brown",
        hex: "#6b4a32"
      },
      {
        name: "Black",
        hex: "#222222"
      },
      {
        name: "White",
        hex: "#ffffff"
      }
    ],
    stock: 18,
    reviews: [
      {
        id: "1-r1",
        author: "Sophea K.",
        rating: 4.5,
        date: "2026-05-02",
        comment: "Fits true to size and the fabric feels great quality for the price."
      },
      {
        id: "1-r2",
        author: "Maly R.",
        rating: 4.5,
        date: "2026-05-18",
        comment: "Love the color in person, exactly like the photos."
      }
    ]
  },
  {
    id: 2,
    name: "Black Baggy Jeans",
    category: "Jeans",
    price: 12,
    rating: 4.4,
    image: "https://i.pinimg.com/736x/d7/25/a7/d725a724039c1cdbbee3146fd1f01462.jpg",
    description: "Relaxed mom-fit jeans in a soft vintage wash.",
    images: [
      "https://i.pinimg.com/736x/d7/25/a7/d725a724039c1cdbbee3146fd1f01462.jpg"
    ],
    sizes: [
      "24",
      "26",
      "28",
      "30",
      "32"
    ],
    colors: [
      {
        name: "Black",
        hex: "#222222"
      },
      {
        name: "White",
        hex: "#ffffff"
      },
      {
        name: "Blush Pink",
        hex: "#f8bbd0"
      }
    ],
    stock: 24,
    reviews: [
      {
        id: "2-r1",
        author: "Dara L.",
        rating: 4.5,
        date: "2026-05-18",
        comment: "A bit tight around the waist for me, ordered a size up and it's perfect now."
      },
      {
        id: "2-r2",
        author: "Sreymom T.",
        rating: 4,
        date: "2026-06-04",
        comment: "This is my third order from Her's, never disappointed."
      },
      {
        id: "2-r3",
        author: "Vanna S.",
        rating: 4.5,
        date: "2026-06-21",
        comment: "Comfortable for all-day wear, goes with almost everything I own."
      }
    ]
  },
  {
    id: 3,
    name: "cortoon Style Baggy Jeans",
    category: "Jeans",
    price: 13,
    rating: 4.3,
    image: "https://i.pinimg.com/control1/736x/8c/a3/4d/8ca34d9e67272179722a2d6e23054ac3.jpg",
    description: "Body-hugging stretch denim that moves with you.",
    images: [
      "https://i.pinimg.com/control1/736x/8c/a3/4d/8ca34d9e67272179722a2d6e23054ac3.jpg"
    ],
    sizes: [
      "24",
      "26",
      "28",
      "30",
      "32"
    ],
    colors: [
      {
        name: "Blush Pink",
        hex: "#f8bbd0"
      },
      {
        name: "Beige",
        hex: "#e8dcc8"
      },
      {
        name: "Navy",
        hex: "#1f2a44"
      }
    ],
    stock: 0,
    reviews: [
      {
        id: "3-r1",
        author: "Kanha B.",
        rating: 4.5,
        date: "2026-06-04",
        comment: "Material is thinner than I expected but still looks good on."
      },
      {
        id: "3-r2",
        author: "Ratha C.",
        rating: 4,
        date: "2026-06-21",
        comment: "Exactly what I needed for the weather here, breathable and light."
      }
    ]
  },
  {
    id: 4,
    name: "Y2K Short Jeans",
    category: "Jeans",
    price: 4,
    rating: 4.7,
    image: "https://i.pinimg.com/1200x/f3/57/11/f357115914d1f3e1613a88d54765b7cf.jpg",
    description: "Statement wide-leg jeans for an effortless silhouette.",
    images: [
      "https://i.pinimg.com/1200x/f3/57/11/f357115914d1f3e1613a88d54765b7cf.jpg"
    ],
    sizes: [
      "24",
      "26",
      "28",
      "30",
      "32"
    ],
    colors: [
      {
        name: "Beige",
        hex: "#e8dcc8"
      },
      {
        name: "Navy",
        hex: "#1f2a44"
      },
      {
        name: "Gray",
        hex: "#9a9a9a"
      }
    ],
    stock: 32,
    reviews: [
      {
        id: "4-r1",
        author: "Bopha N.",
        rating: 4.5,
        date: "2026-06-21",
        comment: "The stitching feels sturdy and the fit is flattering."
      },
      {
        id: "4-r2",
        author: "Sophea K.",
        rating: 4.5,
        date: "2026-07-09",
        comment: "Fits true to size and the fabric feels great quality for the price."
      },
      {
        id: "4-r3",
        author: "Maly R.",
        rating: 5,
        date: "2026-05-02",
        comment: "Love the color in person, exactly like the photos."
      }
    ]
  },
  // ---------- Skirts ----------
  {
    id: 5,
    name: "Pleated Midi Skirt",
    category: "Skirts",
    price: 7,
    rating: 4.5,
    image: "https://i.pinimg.com/control1/1200x/17/7d/19/177d19bc638c1d977a4d8c735201e0ce.jpg",
    description: "Flowy pleated midi skirt, perfect for day to night.",
    images: [
      "https://i.pinimg.com/control1/1200x/17/7d/19/177d19bc638c1d977a4d8c735201e0ce.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Navy",
        hex: "#1f2a44"
      },
      {
        name: "Gray",
        hex: "#9a9a9a"
      },
      {
        name: "Denim Blue",
        hex: "#4a6fa5"
      }
    ],
    stock: 12,
    reviews: [
      {
        id: "5-r1",
        author: "Chenda P.",
        rating: 4.5,
        date: "2026-07-09",
        comment: "Shipping was quick and the packaging was really nice."
      },
      {
        id: "5-r2",
        author: "Dara L.",
        rating: 4.5,
        date: "2026-05-02",
        comment: "A bit tight around the waist for me, ordered a size up and it's perfect now."
      }
    ]
  },
  {
    id: 6,
    name: "Mini Skirt",
    category: "Skirts",
    price: 10,
    rating: 4.2,
    image: "https://i.pinimg.com/736x/02/6f/6b/026f6ba067aaefae19c865cb87e9980c.jpg",
    description: "A wardrobe staple in durable rigid denim.",
    images: [
      "https://i.pinimg.com/736x/02/6f/6b/026f6ba067aaefae19c865cb87e9980c.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Gray",
        hex: "#9a9a9a"
      },
      {
        name: "Denim Blue",
        hex: "#4a6fa5"
      },
      {
        name: "Olive",
        hex: "#6b7353"
      }
    ],
    stock: 6,
    reviews: [
      {
        id: "6-r1",
        author: "Vanna S.",
        rating: 4,
        date: "2026-05-02",
        comment: "Comfortable for all-day wear, goes with almost everything I own."
      },
      {
        id: "6-r2",
        author: "Kanha B.",
        rating: 4,
        date: "2026-05-18",
        comment: "Material is thinner than I expected but still looks good on."
      },
      {
        id: "6-r3",
        author: "Ratha C.",
        rating: 4.5,
        date: "2026-06-04",
        comment: "Exactly what I needed for the weather here, breathable and light."
      }
    ]
  },
  {
    id: 7,
    name: "Women's Navy Blue Plaid Asymmetrical Skirt",
    category: "Skirts",
    price: 12,
    rating: 4.6,
    image: "https://i.pinimg.com/1200x/dc/ed/b9/dcedb99a316c5e60471292de3d158603.jpg",
    description: "Women's Navy Blue Plaid Asymmetrical Skirt,Bow Tie Skirt, Fall/Winter Women Skirt, ,Homecoming ,Renaissance Pants,Fall Wedding Guest Skirt,Party,Old Money Style,Elegant,Office Work Wear Women Skirt,Brunch,Back To School,Business Casual Women,Basic,Teacher,Cute,90s Outfit,Goth,Korean Fashion,Renaissance Fair,Long Skirts at Her's",
    images: [
      "https://i.pinimg.com/1200x/dc/ed/b9/dcedb99a316c5e60471292de3d158603.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Navy",
        hex: "#1f2a44"
      },
      {
        name: "Denim Blue",
        hex: "#4a6fa5"
      },
      {
        name: "Olive",
        hex: "#6b7353"
      }
    ],
    stock: 40,
    reviews: [
      {
        id: "7-r1",
        author: "Sokunthea Y.",
        rating: 4.5,
        date: "2026-05-18",
        comment: "Great value, would recommend to a friend."
      },
      {
        id: "7-r2",
        author: "Bopha N.",
        rating: 4.5,
        date: "2026-06-04",
        comment: "The stitching feels sturdy and the fit is flattering."
      }
    ]
  },
  {
    id: 8,
    name: "A-Line Mini Skirt",
    category: "Skirts",
    price: 7,
    rating: 4.4,
    image: "https://i.pinimg.com/736x/33/cf/7d/33cf7d95d8d9d35c5545f68a1abd32b0.jpg",
    description: "Women's High-Rise A-Line Mini Skort | Women's Bottoms.",
    images: [
      "https://i.pinimg.com/736x/33/cf/7d/33cf7d95d8d9d35c5545f68a1abd32b0.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Olive",
        hex: "#6b7353"
      },
      {
        name: "Brown",
        hex: "#6b4a32"
      },
      {
        name: "Cream",
        hex: "#f5f0e1"
      }
    ],
    stock: 15,
    reviews: [
      {
        id: "8-r1",
        author: "Maly R.",
        rating: 4.5,
        date: "2026-06-04",
        comment: "Love the color in person, exactly like the photos."
      },
      {
        id: "8-r2",
        author: "Chenda P.",
        rating: 4,
        date: "2026-06-21",
        comment: "Shipping was quick and the packaging was really nice."
      },
      {
        id: "8-r3",
        author: "Dara L.",
        rating: 4.5,
        date: "2026-07-09",
        comment: "A bit tight around the waist for me, ordered a size up and it's perfect now."
      }
    ]
  },
  // ---------- Dresses ----------
  {
    id: 9,
    name: "Floral Summer Dress",
    category: "Dresses",
    price: 15,
    rating: 4.8,
    image: "https://i.pinimg.com/736x/ac/c6/3c/acc63c2806bdaac28c4eb2582beacac2.jpg",
    description: "Lightweight floral dress for warm, sunny days.",
    images: [
      "https://i.pinimg.com/736x/ac/c6/3c/acc63c2806bdaac28c4eb2582beacac2.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Brown",
        hex: "#6b4a32"
      },
      {
        name: "Cream",
        hex: "#f5f0e1"
      },
      {
        name: "Black",
        hex: "#222222"
      }
    ],
    stock: 9,
    reviews: [
      {
        id: "9-r1",
        author: "Sreymom T.",
        rating: 5,
        date: "2026-06-21",
        comment: "This is my third order from Her's, never disappointed."
      },
      {
        id: "9-r2",
        author: "Vanna S.",
        rating: 4.5,
        date: "2026-07-09",
        comment: "Comfortable for all-day wear, goes with almost everything I own."
      }
    ]
  },
  {
    id: 10,
    name: "Women's Black Dress",
    category: "Dresses",
    price: 12,
    rating: 4.9,
    image: "https://i.pinimg.com/control1/736x/0c/41/67/0c41679f18fc510c5f15211a7c3f8c5a.jpg",
    description: "Elegant satin evening dress with a fitted bodice.",
    images: [
      "https://i.pinimg.com/control1/736x/0c/41/67/0c41679f18fc510c5f15211a7c3f8c5a.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Black",
        hex: "#222222"
      },
      {
        name: "Cream",
        hex: "#f5f0e1"
      },
      {
        name: "White",
        hex: "#ffffff"
      }
    ],
    stock: 27,
    reviews: [
      {
        id: "10-r1",
        author: "Ratha C.",
        rating: 5,
        date: "2026-07-09",
        comment: "Exactly what I needed for the weather here, breathable and light."
      },
      {
        id: "10-r2",
        author: "Sokunthea Y.",
        rating: 4.5,
        date: "2026-05-02",
        comment: "Great value, would recommend to a friend."
      },
      {
        id: "10-r3",
        author: "Bopha N.",
        rating: 5,
        date: "2026-05-18",
        comment: "The stitching feels sturdy and the fit is flattering."
      }
    ]
  },
  {
    id: 11,
    name: "Off-Shoulder Midi Dress",
    category: "Dresses",
    price: 12,
    rating: 4.5,
    image: "https://i.pinimg.com/control1/736x/92/1b/b9/921bb993a79c58c90a4f18db09bdcd71.jpg",
    description: "Romantic off-shoulder dress with a flowing midi hem.",
    images: [
      "https://i.pinimg.com/control1/736x/92/1b/b9/921bb993a79c58c90a4f18db09bdcd71.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Black",
        hex: "#222222"
      },
      {
        name: "White",
        hex: "#ffffff"
      },
      {
        name: "Blush Pink",
        hex: "#f8bbd0"
      }
    ],
    stock: 3,
    reviews: [
      {
        id: "11-r1",
        author: "Sophea K.",
        rating: 4.5,
        date: "2026-05-02",
        comment: "Fits true to size and the fabric feels great quality for the price."
      },
      {
        id: "11-r2",
        author: "Maly R.",
        rating: 4.5,
        date: "2026-05-18",
        comment: "Love the color in person, exactly like the photos."
      }
    ]
  },
  {
    id: 12,
    name: "Women's Navi-blue Dress",
    category: "Dresses",
    price: 11.5,
    rating: 4.3,
    image: "https://i.pinimg.com/control1/736x/fe/04/6b/fe046bceaadca2a3e9131f519c7ebe7a.jpg",
    description: "Figure-hugging ribbed knit dress for everyday glam.",
    images: [
      "https://i.pinimg.com/control1/736x/fe/04/6b/fe046bceaadca2a3e9131f519c7ebe7a.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Navy",
        hex: "#1f2a44"
      },
      {
        name: "White",
        hex: "#ffffff"
      },
      {
        name: "Blush Pink",
        hex: "#f8bbd0"
      }
    ],
    stock: 21,
    reviews: [
      {
        id: "12-r1",
        author: "Dara L.",
        rating: 4.5,
        date: "2026-05-18",
        comment: "A bit tight around the waist for me, ordered a size up and it's perfect now."
      },
      {
        id: "12-r2",
        author: "Sreymom T.",
        rating: 4,
        date: "2026-06-04",
        comment: "This is my third order from Her's, never disappointed."
      },
      {
        id: "12-r3",
        author: "Vanna S.",
        rating: 4.5,
        date: "2026-06-21",
        comment: "Comfortable for all-day wear, goes with almost everything I own."
      }
    ]
  },
  // ---------- Pants ----------
  {
    id: 13,
    name: "Tailored Wide-Leg Trousers",
    category: "Pants",
    price: 12,
    rating: 4.6,
    image: "https://i.pinimg.com/1200x/84/8c/c4/848cc4f5bccfe347dc7bc22e520fd12f.jpg",
    description: "Sharp tailored trousers with a fluid wide-leg drape.",
    images: [
      "https://i.pinimg.com/1200x/84/8c/c4/848cc4f5bccfe347dc7bc22e520fd12f.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Blush Pink",
        hex: "#f8bbd0"
      },
      {
        name: "Beige",
        hex: "#e8dcc8"
      },
      {
        name: "Navy",
        hex: "#1f2a44"
      }
    ],
    stock: 0,
    reviews: [
      {
        id: "13-r1",
        author: "Kanha B.",
        rating: 4.5,
        date: "2026-06-04",
        comment: "Material is thinner than I expected but still looks good on."
      },
      {
        id: "13-r2",
        author: "Ratha C.",
        rating: 4.5,
        date: "2026-06-21",
        comment: "Exactly what I needed for the weather here, breathable and light."
      }
    ]
  },
  {
    id: 14,
    name: "High-Waist Cargo Pants",
    category: "Pants",
    price: 10,
    rating: 4.2,
    image: "https://i.pinimg.com/control1/736x/92/0a/42/920a420e593aaa2700c126d92aad3cb3.jpg",
    description: "Utility-inspired cargo pants with a modern high waist.",
    images: [
      "https://i.pinimg.com/control1/736x/92/0a/42/920a420e593aaa2700c126d92aad3cb3.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Beige",
        hex: "#e8dcc8"
      },
      {
        name: "Navy",
        hex: "#1f2a44"
      },
      {
        name: "Gray",
        hex: "#9a9a9a"
      }
    ],
    stock: 30,
    reviews: [
      {
        id: "14-r1",
        author: "Bopha N.",
        rating: 4,
        date: "2026-06-21",
        comment: "The stitching feels sturdy and the fit is flattering."
      },
      {
        id: "14-r2",
        author: "Sophea K.",
        rating: 4,
        date: "2026-07-09",
        comment: "Fits true to size and the fabric feels great quality for the price."
      },
      {
        id: "14-r3",
        author: "Maly R.",
        rating: 4.5,
        date: "2026-05-02",
        comment: "Love the color in person, exactly like the photos."
      }
    ]
  },
  {
    id: 15,
    name: "Gray Wide Leg Track Pants with Side Stripes",
    category: "Pants",
    price: 12,
    rating: 4.4,
    image: "https://i.pinimg.com/736x/8c/21/4f/8c214f4eb2279addc16ba1127d55af1a.jpg",
    description: "Cozy joggers with ribbed cuffs for everyday comfort.",
    images: [
      "https://i.pinimg.com/736x/8c/21/4f/8c214f4eb2279addc16ba1127d55af1a.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Gray",
        hex: "#9a9a9a"
      },
      {
        name: "Navy",
        hex: "#1f2a44"
      },
      {
        name: "Denim Blue",
        hex: "#4a6fa5"
      }
    ],
    stock: 17,
    reviews: [
      {
        id: "15-r1",
        author: "Chenda P.",
        rating: 4.5,
        date: "2026-07-09",
        comment: "Shipping was quick and the packaging was really nice."
      },
      {
        id: "15-r2",
        author: "Dara L.",
        rating: 4,
        date: "2026-05-02",
        comment: "A bit tight around the waist for me, ordered a size up and it's perfect now."
      }
    ]
  },
  {
    id: 16,
    name: "Green Wide leg Linen Pants",
    category: "Pants",
    price: 36.5,
    rating: 4.5,
    image: "https://i.pinimg.com/736x/bf/74/70/bf747041b36db78c12ea8a1983780e01.jpg",
    description: "Breathable linen palazzo pants with a breezy fit.",
    images: [
      "https://i.pinimg.com/736x/bf/74/70/bf747041b36db78c12ea8a1983780e01.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Olive",
        hex: "#6b7353"
      },
      {
        name: "Gray",
        hex: "#9a9a9a"
      },
      {
        name: "Denim Blue",
        hex: "#4a6fa5"
      }
    ],
    stock: 11,
    reviews: [
      {
        id: "16-r1",
        author: "Vanna S.",
        rating: 4.5,
        date: "2026-05-02",
        comment: "Comfortable for all-day wear, goes with almost everything I own."
      },
      {
        id: "16-r2",
        author: "Kanha B.",
        rating: 4.5,
        date: "2026-05-18",
        comment: "Material is thinner than I expected but still looks good on."
      },
      {
        id: "16-r3",
        author: "Ratha C.",
        rating: 4.5,
        date: "2026-06-04",
        comment: "Exactly what I needed for the weather here, breathable and light."
      }
    ]
  },
  // ---------- T-Shirts ----------
  {
    id: 17,
    name: "Classic Ribbed Crop Top",
    category: "T-Shirts",
    price: 4,
    rating: 4.3,
    image: "https://i.pinimg.com/control1/1200x/74/9d/72/749d7274c92d6e9631515e138f95a1df.jpg",
    description: "Soft ribbed crop top that pairs with everything.",
    images: [
      "https://i.pinimg.com/control1/1200x/74/9d/72/749d7274c92d6e9631515e138f95a1df.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Denim Blue",
        hex: "#4a6fa5"
      },
      {
        name: "Olive",
        hex: "#6b7353"
      },
      {
        name: "Brown",
        hex: "#6b4a32"
      }
    ],
    stock: 25,
    reviews: [
      {
        id: "17-r1",
        author: "Sokunthea Y.",
        rating: 4.5,
        date: "2026-05-18",
        comment: "Great value, would recommend to a friend."
      },
      {
        id: "17-r2",
        author: "Bopha N.",
        rating: 4,
        date: "2026-06-04",
        comment: "The stitching feels sturdy and the fit is flattering."
      }
    ]
  },
  {
    id: 18,
    name: "Brown Slim Fit Top",
    category: "T-Shirts",
    price: 6,
    rating: 4.5,
    image: "https://i.pinimg.com/736x/1c/31/ec/1c31ec7d565bfb205135369d814421ec.jpg",
    description: "Relaxed oversized tee with a subtle printed graphic.",
    images: [
      "https://i.pinimg.com/736x/1c/31/ec/1c31ec7d565bfb205135369d814421ec.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Brown",
        hex: "#6b4a32"
      },
      {
        name: "Olive",
        hex: "#6b7353"
      },
      {
        name: "Cream",
        hex: "#f5f0e1"
      }
    ],
    stock: 8,
    reviews: [
      {
        id: "18-r1",
        author: "Maly R.",
        rating: 4.5,
        date: "2026-06-04",
        comment: "Love the color in person, exactly like the photos."
      },
      {
        id: "18-r2",
        author: "Chenda P.",
        rating: 4.5,
        date: "2026-06-21",
        comment: "Shipping was quick and the packaging was really nice."
      },
      {
        id: "18-r3",
        author: "Dara L.",
        rating: 4.5,
        date: "2026-07-09",
        comment: "A bit tight around the waist for me, ordered a size up and it's perfect now."
      }
    ]
  },
  {
    id: 19,
    name: "Navi-blue Off-Shoder",
    category: "T-Shirts",
    price: 5,
    rating: 4.1,
    image: "https://i.pinimg.com/736x/3a/6f/79/3a6f7968db42cd509532f04928f9d420.jpg",
    description: "An everyday essential in breathable 100% cotton.",
    images: [
      "https://i.pinimg.com/736x/3a/6f/79/3a6f7968db42cd509532f04928f9d420.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Navy",
        hex: "#1f2a44"
      },
      {
        name: "Brown",
        hex: "#6b4a32"
      },
      {
        name: "Cream",
        hex: "#f5f0e1"
      }
    ],
    stock: 19,
    reviews: [
      {
        id: "19-r1",
        author: "Sreymom T.",
        rating: 4,
        date: "2026-06-21",
        comment: "This is my third order from Her's, never disappointed."
      },
      {
        id: "19-r2",
        author: "Vanna S.",
        rating: 4,
        date: "2026-07-09",
        comment: "Comfortable for all-day wear, goes with almost everything I own."
      }
    ]
  },
  {
    id: 20,
    name: "Mountains Cream T-Shirts",
    category: "T-Shirts",
    price: 14,
    rating: 4.6,
    image: "https://i.pinimg.com/736x/a1/6e/7a/a16e7a94d5ec7e8dc80ed683db5d377f.jpg",
    description: "Playful knotted-front tee for a cinched silhouette.",
    images: [
      "https://i.pinimg.com/736x/a1/6e/7a/a16e7a94d5ec7e8dc80ed683db5d377f.jpg"
    ],
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    colors: [
      {
        name: "Cream",
        hex: "#f5f0e1"
      },
      {
        name: "Black",
        hex: "#222222"
      },
      {
        name: "White",
        hex: "#ffffff"
      }
    ],
    stock: 14,
    reviews: [
      {
        id: "20-r1",
        author: "Ratha C.",
        rating: 4.5,
        date: "2026-07-09",
        comment: "Exactly what I needed for the weather here, breathable and light."
      },
      {
        id: "20-r2",
        author: "Sokunthea Y.",
        rating: 4.5,
        date: "2026-05-02",
        comment: "Great value, would recommend to a friend."
      },
      {
        id: "20-r3",
        author: "Bopha N.",
        rating: 4.5,
        date: "2026-05-18",
        comment: "The stitching feels sturdy and the fit is flattering."
      }
    ]
  },
];

export default products;

// All available categories, derived from the product list (used for filters).
export const categories = ["Jeans", "Skirts", "Dresses", "Pants", "T-Shirts"];
