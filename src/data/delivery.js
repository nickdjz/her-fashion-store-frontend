// Delivery companies offered at checkout. Each has a flat shipping fee
// and an estimated number of business days used to compute an estimated
// delivery date once selected.
const deliveryCompanies = [
  {
    id: "vireak-buntham",
    name: "Vireak Buntham Express",
    icon: "fa-truck-fast",
    fee: 1.5,
    minDays: 1,
    maxDays: 2,
    description: "Fastest option — nationwide next-day delivery in most provinces.",
  },
  {
    id: "jt-express",
    name: "J&T Express",
    icon: "fa-truck",
    fee: 2,
    minDays: 2,
    maxDays: 3,
    description: "Reliable door-to-door courier with real-time tracking.",
  },
];

export default deliveryCompanies;

// Formats an estimated delivery date range, e.g. "Aug 3 – Aug 5, 2026".
export function formatEstimatedDelivery(minDays, maxDays) {
  const now = new Date();
  const start = new Date(now);
  start.setDate(start.getDate() + minDays);
  const end = new Date(now);
  end.setDate(end.getDate() + maxDays);

  const opts = { month: "short", day: "numeric" };
  const startLabel = start.toLocaleDateString(undefined, opts);
  const endLabel = end.toLocaleDateString(undefined, { ...opts, year: "numeric" });
  return `${startLabel} – ${endLabel}`;
}
