// React Router let us pass a one-off object via navigate(path, { state }).
// Next.js's router has no equivalent, so "Buy Now" (skip the cart, check
// out with just this one item) hands the item off via sessionStorage
// instead — set right before navigating, read once and cleared on the
// Payment page.
const KEY = "hers-buy-now-item";

export function setBuyNowItem(item) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(KEY, JSON.stringify(item));
}

export function takeBuyNowItem() {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(KEY);
  if (!raw) return null;
  sessionStorage.removeItem(KEY);
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}
