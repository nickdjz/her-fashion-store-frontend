import { redirect } from "next/navigation";

// The navbar's "My Orders" links point at /orders for a short, memorable
// URL — this just forwards to the real page under the Account dashboard.
export default function OrdersRedirect() {
  redirect("/account/orders");
}
