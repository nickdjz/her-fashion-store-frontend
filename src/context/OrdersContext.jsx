"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// OrdersContext holds the shopper's placed-order history so the Payment
// page can record a new order the moment checkout is confirmed, and the
// Account > My Orders page can display + track it.
const OrdersContext = createContext();

// Custom hook so components can just call useOrders() instead of
// importing useContext + OrdersContext every time.
export function useOrders() {
  return useContext(OrdersContext);
}

// ---------------------------------------------------------------------
// Order status flow
// ---------------------------------------------------------------------
// Two different sequences depending on whether the order was paid online
// (card / ABA Pay / ACLEDA Pay — already verified before the order is
// ever created) or Cash on Delivery (nothing to verify online, so it
// starts life as "Pending Payment" and stays unpaid until the courier
// collects cash at the door on delivery).
export const COD_FLOW = [
  "Pending Payment",
  "Processing",
  "Ready to Ship",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

export const PAID_FLOW = [
  "Payment Verified",
  "Processing",
  "Ready to Ship",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

// Terminal states that can happen off the main flow, from either branch.
export const TERMINAL_STATUSES = ["Delivered", "Cancelled", "Refunded"];

// Statuses a shopper is still allowed to self-cancel from (once it's
// shipped, it's out of the warehouse and needs a return/refund instead).
const CANCELLABLE_STATUSES = ["Pending Payment", "Payment Verified", "Processing"];

export function getOrderFlow(order) {
  return order.paymentMethod === "Cash on Delivery" ? COD_FLOW : PAID_FLOW;
}

export function canCancelOrder(order) {
  return CANCELLABLE_STATUSES.includes(order.orderStatus);
}

export function canRequestRefund(order) {
  return ["Shipped", "Out for Delivery", "Delivered"].includes(order.orderStatus);
}

// How many demo ticks (see the auto-advance effect below) an order sits
// at each stage before moving to the next one. Kept short so a shopper
// watching the Account > My Orders page actually sees it progress.
const TICK_MS = 20000;

export function OrdersProvider({ children }) {
  // Load any saved order history from localStorage on first render.
  const [orders, setOrders] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem("hers-orders");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Whenever the order list changes, save it to localStorage.
  useEffect(() => {
    localStorage.setItem("hers-orders", JSON.stringify(orders));
  }, [orders]);

  // ---- Simulated fulfillment: every TICK_MS, nudge each active order
  // one step further along its flow. This is a front-end-only demo (no
  // real warehouse/courier backend), but it gives "Track current
  // orders" something real to show instead of a status frozen forever
  // at "Processing". Cancelled/Refunded orders are left alone. ----
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders((prev) =>
        prev.map((order) => {
          if (TERMINAL_STATUSES.includes(order.orderStatus)) return order;

          const flow = getOrderFlow(order);
          const currentIndex = flow.indexOf(order.orderStatus);
          if (currentIndex === -1 || currentIndex === flow.length - 1) return order;

          const nextStatus = flow[currentIndex + 1];
          const justDelivered = nextStatus === "Delivered";

          return {
            ...order,
            orderStatus: nextStatus,
            // Cash collected by the courier the moment it's marked Delivered.
            paymentStatus:
              justDelivered && order.paymentMethod === "Cash on Delivery"
                ? "Paid (Cash Collected)"
                : order.paymentStatus,
            statusHistory: [
              ...(order.statusHistory || []),
              { status: nextStatus, at: new Date().toISOString() },
            ],
          };
        })
      );
    }, TICK_MS);
    return () => clearInterval(interval);
  }, []);

  // Record a newly-placed order at the top of the list. Only ever
  // called once payment has genuinely succeeded (or for Cash on
  // Delivery, where there's nothing online to verify yet) — see
  // Payment.jsx's finalizeOrder().
  const addOrder = (order) => {
    const initialStatus =
      order.paymentMethod === "Cash on Delivery" ? "Pending Payment" : "Payment Verified";

    const newOrder = {
      id: `HS-${Date.now().toString().slice(-8)}`,
      placedAt: new Date().toISOString(),
      orderStatus: initialStatus,
      statusHistory: [{ status: initialStatus, at: new Date().toISOString() }],
      ...order,
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  // Shopper-initiated cancellation, only allowed while the order hasn't
  // shipped yet (see CANCELLABLE_STATUSES above).
  const cancelOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId && canCancelOrder(order)
          ? {
              ...order,
              orderStatus: "Cancelled",
              statusHistory: [
                ...(order.statusHistory || []),
                { status: "Cancelled", at: new Date().toISOString() },
              ],
            }
          : order
      )
    );
  };

  // Shopper-initiated refund request once an order has already shipped.
  const requestRefund = (orderId) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId && canRequestRefund(order)
          ? {
              ...order,
              orderStatus: "Refunded",
              statusHistory: [
                ...(order.statusHistory || []),
                { status: "Refunded", at: new Date().toISOString() },
              ],
            }
          : order
      )
    );
  };

  const value = { orders, addOrder, cancelOrder, requestRefund };

  return (
    <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
  );
}
