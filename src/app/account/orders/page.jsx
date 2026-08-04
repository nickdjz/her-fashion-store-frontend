"use client";

import React from "react";
import Link from "next/link";
import {
  useOrders,
  getOrderFlow,
  canCancelOrder,
  canRequestRefund,
  TERMINAL_STATUSES,
} from "../../../context/OrdersContext.jsx";

// Small horizontal progress tracker: every stage in the order's flow,
// with everything up to and including the current stage lit up.
function OrderTracker({ order }) {
  if (order.orderStatus === "Cancelled" || order.orderStatus === "Refunded") {
    return (
      <div className={`order-tracker order-tracker--${order.orderStatus.toLowerCase()}`}>
        <i
          className={`fa-solid ${
            order.orderStatus === "Cancelled" ? "fa-circle-xmark" : "fa-rotate-left"
          }`}
        ></i>
        {order.orderStatus === "Cancelled" ? "Order Cancelled" : "Order Refunded"}
      </div>
    );
  }

  const flow = getOrderFlow(order);
  const currentIndex = flow.indexOf(order.orderStatus);

  return (
    <div className="order-tracker">
      {flow.map((step, i) => (
        <div
          className={`order-tracker__step ${i <= currentIndex ? "done" : ""} ${
            i === currentIndex ? "current" : ""
          }`}
          key={step}
        >
          <span className="order-tracker__dot">
            {i < currentIndex ? <i className="fa-solid fa-check"></i> : i + 1}
          </span>
          <span className="order-tracker__label">{step}</span>
          {i < flow.length - 1 && <span className="order-tracker__line"></span>}
        </div>
      ))}
    </div>
  );
}

// "My Orders" tab of the Account dashboard — every order this browser
// has placed (recorded by the Payment page on checkout), most recent
// first, with live tracking, delivery details, and payment status.
export default function AccountOrders() {
  const { orders, cancelOrder, requestRefund } = useOrders();

  if (orders.length === 0) {
    return (
      <div className="account-panel">
        <h2>My Orders</h2>
        <div className="empty-state fade-in">
          <i className="fa-solid fa-box-open"></i>
          <p>You don't have any orders yet.</p>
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
      <h2>My Orders</h2>

      <div className="order-history">
        {orders.map((order) => (
          <div className="order-history__card fade-in" key={order.id}>
            <div className="order-history__header">
              <div>
                <p className="order-history__id">Order {order.id}</p>
                <p className="order-history__date">
                  {new Date(order.placedAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div className="order-history__badges">
                <span
                  className={`order-history__status ${
                    isPaidStatus(order.paymentStatus) ? "is-paid" : "is-pending"
                  }`}
                >
                  {order.paymentStatus}
                </span>
                {!TERMINAL_STATUSES.includes(order.orderStatus) && (
                  <span className="order-history__status is-active">{order.orderStatus}</span>
                )}
              </div>
            </div>

            <OrderTracker order={order} />

            <div className="order-history__items">
              {order.items.map((item, i) => (
                <div className="order-history__item" key={i}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <p>{item.name}</p>
                    <p className="order-history__item-meta">
                      {item.size && <>Size: {item.size} · </>}
                      {item.color && <>Color: {item.color} · </>}
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {order.delivery?.company && (
              <div className="order-history__delivery">
                <p>
                  <i className="fa-solid fa-truck"></i> {order.delivery.company}
                </p>
                <p>
                  <i className="fa-solid fa-location-dot"></i> {order.delivery.recipientName},{" "}
                  {order.delivery.phone}
                </p>
                <p className="order-history__delivery-address">{order.delivery.address}</p>
                <p>Estimated delivery: {order.delivery.estimatedDate}</p>
              </div>
            )}

            <div className="order-history__footer">
              <span>
                Payment: {order.paymentMethod}
                {order.payment?.last4 && ` •••• ${order.payment.last4}`}
              </span>
              <span className="order-history__total">
                Subtotal ${order.itemsSubtotal?.toFixed(2) ?? order.total.toFixed(2)} + Shipping $
                {(order.shippingFee ?? 0).toFixed(2)} = Total ${order.total.toFixed(2)}
              </span>
            </div>

            {(canCancelOrder(order) || canRequestRefund(order)) && (
              <div className="order-history__actions">
                {canCancelOrder(order) && (
                  <button
                    type="button"
                    className="btn btn--outline btn--ripple"
                    onClick={() => cancelOrder(order.id)}
                  >
                    Cancel Order
                  </button>
                )}
                {canRequestRefund(order) && (
                  <button
                    type="button"
                    className="btn btn--outline btn--ripple"
                    onClick={() => requestRefund(order.id)}
                  >
                    Request Refund
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
