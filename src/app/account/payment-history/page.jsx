"use client";

import React from "react";
import Link from "next/link";
import { useOrders } from "../../../context/OrdersContext.jsx";

// "Payment History" tab of the Account dashboard — every payment
// attempt recorded against an order, most recent first. This is
// deliberately separate from "My Orders" (which is about delivery
// status) since a shopper checking their payments cares about method,
// amount, and status, not shipping progress.
export default function AccountPaymentHistory() {
  const { orders } = useOrders();

  if (orders.length === 0) {
    return (
      <div className="account-panel">
        <h2>Payment History</h2>
        <div className="empty-state fade-in">
          <i className="fa-solid fa-receipt"></i>
          <p>You don't have any payments yet.</p>
          <Link href="/products" className="btn btn--gradient btn--ripple">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  const isPaidStatus = (status) =>
    status === "Paid" || status === "Payment Confirmed" || status?.startsWith("Paid");

  return (
    <div className="account-panel">
      <h2>Payment History</h2>
      <div className="payment-history">
        {orders.map((order) => (
          <div className="payment-history__row fade-in" key={order.id}>
            <div className="payment-history__icon">
              <i
                className={`fa-solid ${
                  order.paymentMethod === "Credit/Debit Card"
                    ? "fa-credit-card"
                    : order.paymentMethod === "Cash on Delivery"
                    ? "fa-money-bill-wave"
                    : "fa-mobile-screen-button"
                }`}
              ></i>
            </div>
            <div className="payment-history__details">
              <p className="payment-history__method">
                {order.paymentMethod}
                {order.payment?.last4 && ` •••• ${order.payment.last4}`}
              </p>
              <p className="payment-history__meta">
                Order {order.id} ·{" "}
                {new Date(order.placedAt).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
                {order.payment?.transactionId && ` · Ref: ${order.payment.transactionId}`}
              </p>
            </div>
            <div className="payment-history__amount">
              <span>${order.total.toFixed(2)}</span>
              <span
                className={`payment-history__status ${
                  isPaidStatus(order.paymentStatus) ? "is-paid" : "is-pending"
                }`}
              >
                {order.paymentStatus}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
