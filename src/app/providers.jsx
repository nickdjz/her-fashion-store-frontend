"use client";

import { AuthProvider } from "../context/AuthContext.jsx";
import { ProductsProvider } from "../context/ProductsContext.jsx";
import { CartProvider } from "../context/CartContext.jsx";
import { WishlistProvider } from "../context/WishlistContext.jsx";
import { RecentlyViewedProvider } from "../context/RecentlyViewedContext.jsx";
import { OrdersProvider } from "../context/OrdersContext.jsx";
import AppShell from "../components/AppShell.jsx";

// All the shared state providers the app needs, same nesting as before:
//   AuthProvider            - the logged-in user (wraps Clerk hooks)
//   ProductsProvider        - the product catalog (fetched from Strapi)
//   CartProvider            - the shopping cart (localStorage)
//   WishlistProvider        - saved/favorited products (localStorage)
//   RecentlyViewedProvider  - products the shopper recently opened (localStorage)
//   OrdersProvider          - placed-order history (localStorage)
export default function Providers({ children }) {
  return (
    <AuthProvider>
      <ProductsProvider>
        <CartProvider>
          <WishlistProvider>
            <RecentlyViewedProvider>
              <OrdersProvider>
                <AppShell>{children}</AppShell>
              </OrdersProvider>
            </RecentlyViewedProvider>
          </WishlistProvider>
        </CartProvider>
      </ProductsProvider>
    </AuthProvider>
  );
}
