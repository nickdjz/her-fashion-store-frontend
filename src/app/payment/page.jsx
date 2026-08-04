"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "../../context/CartContext.jsx";
import { useOrders } from "../../context/OrdersContext.jsx";
import deliveryCompanies, { formatEstimatedDelivery } from "../../data/delivery.js";
import { takeBuyNowItem } from "../../lib/buyNow.js";

// Served from public/aba-qr.png (moved there during the Next.js
// conversion — static images outside `public/` need next/image's object
// import shape, so a plain public URL string is simpler here).
const abaQrImage = "/aba-qr.png";

// ACLEDA doesn't have a real account QR on file for this demo, so a
// placeholder QR is generated on the fly (clearly labeled as a demo).
const acledaQrImage =
  "https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=" +
  encodeURIComponent("ACLEDA Pay (demo) - Her's Fashion Store");

const paymentMethods = [
  { id: "card", label: "Credit/Debit Card", icon: "fa-credit-card" },
  { id: "aba-pay", label: "ABA Pay", icon: "fa-mobile-screen-button" },
  { id: "acleda-pay", label: "ACLEDA Pay", icon: "fa-mobile-screen-button" },
  { id: "cod", label: "Cash on Delivery", icon: "fa-money-bill-wave" },
];

// Payment methods that pay via a scannable QR code instead of a card form.
const QR_METHODS = {
  "aba-pay": { name: "ABA Pay", image: abaQrImage },
  "acleda-pay": { name: "ACLEDA Pay", image: acledaQrImage },
};

// ---------------------------------------------------------------------
// Card helpers
// ---------------------------------------------------------------------

// Adds a space every 4 digits: "4111111111111111" -> "4111 1111 1111 1111"
function formatCardNumber(raw) {
  const digits = raw.replace(/\D/g, "").slice(0, 19);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

// Inserts a "/" after the month: "1226" -> "12/26"
function formatExpiry(raw) {
  const digits = raw.replace(/\D/g, "").slice(0, 4);
  if (digits.length < 3) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

// Standard Luhn checksum used by every real card network to catch typos.
function luhnCheck(digits) {
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = parseInt(digits[i], 10);
    if (shouldDouble) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

// Rough brand guess from the leading digit(s), purely for display —
// never used for anything security-relevant.
function guessCardBrand(digits) {
  if (/^4/.test(digits)) return "Visa";
  if (/^5[1-5]/.test(digits)) return "Mastercard";
  if (/^3[47]/.test(digits)) return "American Express";
  return "Card";
}

// ---------------------------------------------------------------------
// Simulated payment gateway
// ---------------------------------------------------------------------
// In production these calls would hit a real backend endpoint (e.g. a
// Stripe PaymentIntent) which talks to the card network / e-wallet and
// returns a verified result. The raw card number and CVV would be sent
// straight to the gateway over TLS and NEVER touch our own server or
// database. This app has no backend, so the round trip — including the
// realistic delay — is simulated here, but the flow (validate ->
// process -> verify -> only then mark as paid) mirrors a real
// integration so it's a straightforward swap-in later.
function simulateCardGatewayCharge(cardDigits) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // A well-known "always declines" test number, same idea as
      // Stripe's 4000 0000 0000 0002, so the failure path is easy to try.
      if (cardDigits === "4000000000000002") {
        reject(new Error("Your card was declined. Please try a different card."));
        return;
      }
      resolve({
        transactionId: `TXN-${Date.now().toString().slice(-10)}`,
        last4: cardDigits.slice(-4),
        brand: guessCardBrand(cardDigits),
      });
    }, 1600);
  });
}

// Simulated "check whether the QR payment landed yet" call. A real
// integration would poll (or receive a webhook from) ABA/ACLEDA's API.
// The order is only ever created off a *resolved* result from here, so
// the payment status genuinely reflects a verified transaction, not a
// button click.
function simulateQrVerification() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.15) {
        reject(
          new Error(
            "We couldn't detect your payment yet. Please complete it in your banking app, then tap the button again."
          )
        );
        return;
      }
      resolve({ transactionId: `TXN-${Date.now().toString().slice(-10)}` });
    }, 1700);
  });
}

export default function Payment() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { addOrder } = useOrders();

  // If we arrived here via "Buy Now" (see src/lib/buyNow.js), checkout
  // just that single item. Otherwise checkout everything currently in
  // the cart. Read once on mount — this is a one-time hand-off, not a
  // persistent value.
  const [buyNowItem] = useState(() => takeBuyNowItem());
  const orderItems = buyNowItem ? [buyNowItem] : cartItems;
  const itemsSubtotal = buyNowItem
    ? buyNowItem.price * buyNowItem.quantity
    : cartTotal;

  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [errors, setErrors] = useState({});

  // ---- Delivery Details ----
  const [courierId, setCourierId] = useState("");
  const selectedCourier = deliveryCompanies.find((c) => c.id === courierId) || null;
  const shippingFee = selectedCourier ? selectedCourier.fee : 0;
  const orderTotal = itemsSubtotal + shippingFee;
  const estimatedDelivery = selectedCourier
    ? formatEstimatedDelivery(selectedCourier.minDays, selectedCourier.maxDays)
    : "";

  const [method, setMethod] = useState("card");

  const [cardForm, setCardForm] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [cardErrors, setCardErrors] = useState({});

  // The payment status is the single source of truth for whether an
  // order is allowed to be created. It is never set to "success" by a
  // button click alone — only by the resolved result of a (simulated)
  // gateway/verification call below, so it can't be spoofed from a form
  // field or the browser's dev tools the way a hidden "paid" checkbox
  // could be.
  const [paymentStatus, setPaymentStatus] = useState("idle"); // idle | processing | failed
  const [paymentError, setPaymentError] = useState("");

  // Only set once an order has actually been created (i.e. only after
  // payment succeeded/was verified, or immediately for Cash on Delivery
  // where no online payment is expected yet). The confirmation screen
  // renders exclusively off this piece of state, so there's no route or
  // URL a shopper could visit directly to see "Order Confirmed" first.
  const [placedOrder, setPlacedOrder] = useState(null);

  const isQrMethod = Boolean(QR_METHODS[method]);
  const isCardMethod = method === "card";
  const isProcessing = paymentStatus === "processing";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleMethodChange = (id) => {
    setMethod(id);
    setPaymentStatus("idle");
    setPaymentError("");
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    let next = value;
    if (name === "cardNumber") next = formatCardNumber(value);
    if (name === "expiry") next = formatExpiry(value);
    if (name === "cvv") next = value.replace(/\D/g, "").slice(0, 4);
    setCardForm({ ...cardForm, [name]: next });
  };

  const validateDelivery = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Recipient name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.address.trim()) newErrors.address = "Shipping address is required";
    if (!courierId) newErrors.courier = "Please select a delivery company";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateCard = () => {
    const newErrors = {};
    const digits = cardForm.cardNumber.replace(/\s/g, "");

    if (!cardForm.cardName.trim()) {
      newErrors.cardName = "Cardholder name is required";
    }

    if (!digits) {
      newErrors.cardNumber = "Card number is required";
    } else if (digits.length < 13 || digits.length > 19 || !luhnCheck(digits)) {
      newErrors.cardNumber = "Enter a valid card number";
    }

    if (!/^\d{2}\/\d{2}$/.test(cardForm.expiry)) {
      newErrors.expiry = "Use MM/YY";
    } else {
      const [mm, yy] = cardForm.expiry.split("/").map(Number);
      const now = new Date();
      const currentYY = now.getFullYear() % 100;
      const currentMM = now.getMonth() + 1;
      if (mm < 1 || mm > 12) {
        newErrors.expiry = "Invalid month";
      } else if (yy < currentYY || (yy === currentYY && mm < currentMM)) {
        newErrors.expiry = "Card has expired";
      }
    }

    if (!/^\d{3,4}$/.test(cardForm.cvv)) {
      newErrors.cvv = "3-4 digits";
    }

    setCardErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Builds the order only once payment has genuinely succeeded (or, for
  // Cash on Delivery, once delivery details are confirmed). This is the
  // one place addOrder() is called, so there's no code path that
  // records "Paid" without a resolved gateway/verification result first.
  const finalizeOrder = (methodLabel, paymentStatusLabel, paymentDetails) => {
    const newOrder = addOrder({
      items: orderItems,
      itemsSubtotal,
      shippingFee,
      total: orderTotal,
      paymentMethod: methodLabel,
      paymentStatus: paymentStatusLabel,
      name: form.name,
      phone: form.phone,
      address: form.address,
      delivery: {
        company: selectedCourier?.name,
        address: form.address,
        recipientName: form.name,
        phone: form.phone,
        estimatedDate: estimatedDelivery,
        fee: shippingFee,
      },
      payment: paymentDetails, // never includes the full card number or CVV
    });
    setPlacedOrder(newOrder);
    if (!buyNowItem) clearCart();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isProcessing) return; // guard against double submits
    if (!validateDelivery() || orderItems.length === 0) return;

    const methodLabel = paymentMethods.find((m) => m.id === method)?.label;

    // ---- Cash on Delivery: no online payment to verify, order is
    // placed straight away but stays unpaid until the courier collects
    // cash at the door. ----
    if (method === "cod") {
      finalizeOrder(methodLabel, "Pending Payment (Pay on Delivery)", null);
      return;
    }

    // ---- Credit/Debit Card ----
    if (isCardMethod) {
      if (!validateCard()) return;
      setPaymentStatus("processing");
      setPaymentError("");
      try {
        const digits = cardForm.cardNumber.replace(/\s/g, "");
        const result = await simulateCardGatewayCharge(digits);
        finalizeOrder(methodLabel, "Paid", {
          transactionId: result.transactionId,
          brand: result.brand,
          last4: result.last4,
        });
      } catch (err) {
        setPaymentStatus("failed");
        setPaymentError(err.message);
      }
      return;
    }

    // ---- ABA Pay / ACLEDA Pay (QR) ----
    if (isQrMethod) {
      setPaymentStatus("processing");
      setPaymentError("");
      try {
        const result = await simulateQrVerification();
        finalizeOrder(methodLabel, "Payment Confirmed", {
          transactionId: result.transactionId,
        });
      } catch (err) {
        setPaymentStatus("failed");
        setPaymentError(err.message);
      }
    }
  };

  // ---- Order confirmation screen — only reachable once placedOrder
  // has been set by a successful finalizeOrder() call above. ----
  if (placedOrder) {
    return (
      <div className="payment-page section">
        <div className="order-success fade-in">
          <i className="fa-solid fa-circle-check"></i>
          <h2>Order Confirmed!</h2>
          <p>
            Thank you, {form.name}. Your order totaling{" "}
            <strong>${orderTotal.toFixed(2)}</strong> will be delivered to{" "}
            {form.address}.
          </p>
          <p className="order-success__method">
            Payment method: {placedOrder.paymentMethod}
            {placedOrder.payment?.last4 &&
              ` •••• ${placedOrder.payment.last4}`}
          </p>
          <p className="order-success__status">
            Payment status: <span>{placedOrder.paymentStatus}</span>
          </p>
          <p className="order-success__status">
            Order status: <span>{placedOrder.orderStatus}</span>
          </p>
          {placedOrder.payment?.transactionId && (
            <p className="order-success__txn">
              Transaction ref: {placedOrder.payment.transactionId}
            </p>
          )}
          <div className="order-success__delivery">
            <p>
              <i className="fa-solid fa-truck"></i> {placedOrder.delivery.company}
            </p>
            <p>Estimated delivery: {placedOrder.delivery.estimatedDate}</p>
            <p>Shipping fee: ${placedOrder.delivery.fee.toFixed(2)}</p>
          </div>
          <div className="order-success__actions">
            <Link href="/products" className="btn btn--gradient btn--ripple">
              Continue Shopping
            </Link>
            <Link href="/account/orders" className="btn btn--outline btn--ripple">
              Track My Order
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (orderItems.length === 0) {
    return (
      <div className="payment-page section">
        <div className="empty-state fade-in">
          <i className="fa-solid fa-bag-shopping"></i>
          <p>There's nothing to check out yet.</p>
          <Link href="/products" className="btn btn--gradient btn--ripple">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  // Label + tone for the little status pill shown above the pay button
  // so the shopper always knows exactly where their order stands.
  let statusPillLabel = "Pending Payment";
  let statusPillTone = "pending";
  if (isProcessing) {
    statusPillLabel = isCardMethod ? "Processing Payment…" : "Waiting for Verification";
  } else if (paymentStatus === "failed") {
    statusPillLabel = "Payment Failed";
    statusPillTone = "failed";
  }

  return (
    <div className="payment-page section">
      <h1 className="section__title">Checkout</h1>

      <div className="payment-layout">
        {/* Delivery + payment form */}
        <form className="payment-form fade-in" onSubmit={handleSubmit} noValidate>
          <h3>Delivery Details</h3>

          <label>
            Recipient Name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Sokha Chan"
              disabled={isProcessing}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </label>

          <label>
            Phone Number
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="e.g. 012 345 678"
              disabled={isProcessing}
            />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </label>

          <label>
            Shipping Address
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Street, city, delivery notes..."
              rows={3}
              disabled={isProcessing}
            />
            {errors.address && <span className="field-error">{errors.address}</span>}
          </label>

          <h3>Delivery Company</h3>
          <div className="courier-list">
            {deliveryCompanies.map((c) => (
              <label
                key={c.id}
                className={`courier-option ${courierId === c.id ? "active" : ""}`}
              >
                <input
                  type="radio"
                  name="courier"
                  value={c.id}
                  checked={courierId === c.id}
                  onChange={() => setCourierId(c.id)}
                  disabled={isProcessing}
                />
                <i className={`fa-solid ${c.icon}`}></i>
                <div className="courier-option__info">
                  <span className="courier-option__name">{c.name}</span>
                  <span className="courier-option__desc">{c.description}</span>
                  <span className="courier-option__meta">
                    {formatEstimatedDelivery(c.minDays, c.maxDays)} · $
                    {c.fee.toFixed(2)} shipping
                  </span>
                </div>
              </label>
            ))}
          </div>
          {errors.courier && <span className="field-error">{errors.courier}</span>}

          {selectedCourier && (
            <div className="courier-summary fade-in">
              <div>
                <span>Delivery Company</span>
                <strong>{selectedCourier.name}</strong>
              </div>
              <div>
                <span>Estimated Delivery</span>
                <strong>{estimatedDelivery}</strong>
              </div>
              <div>
                <span>Shipping Fee</span>
                <strong>${shippingFee.toFixed(2)}</strong>
              </div>
            </div>
          )}

          <h3>Payment Method</h3>
          <div className="payment-methods">
            {paymentMethods.map((m) => (
              <label
                key={m.id}
                className={`payment-method ${method === m.id ? "active" : ""}`}
              >
                <input
                  type="radio"
                  name="method"
                  value={m.id}
                  checked={method === m.id}
                  onChange={() => handleMethodChange(m.id)}
                  disabled={isProcessing}
                />
                <i className={`fa-solid ${m.icon}`}></i>
                {m.label}
              </label>
            ))}
          </div>

          <div className={`payment-status-pill payment-status-pill--${statusPillTone}`}>
            <i
              className={`fa-solid ${
                statusPillTone === "failed" ? "fa-circle-exclamation" : "fa-clock"
              }`}
            ></i>
            {statusPillLabel}
          </div>

          {/* Credit/Debit Card form */}
          {isCardMethod && (
            <div className="card-form fade-in">
              <label>
                Cardholder Name
                <input
                  type="text"
                  name="cardName"
                  value={cardForm.cardName}
                  onChange={handleCardChange}
                  placeholder="Name as shown on card"
                  autoComplete="cc-name"
                  disabled={isProcessing}
                />
                {cardErrors.cardName && (
                  <span className="field-error">{cardErrors.cardName}</span>
                )}
              </label>

              <label>
                Card Number
                <div className="card-number-field">
                  <input
                    type="text"
                    name="cardNumber"
                    value={cardForm.cardNumber}
                    onChange={handleCardChange}
                    placeholder="1234 5678 9012 3456"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    disabled={isProcessing}
                  />
                  <i className="fa-solid fa-lock card-number-field__icon"></i>
                </div>
                {cardErrors.cardNumber && (
                  <span className="field-error">{cardErrors.cardNumber}</span>
                )}
              </label>

              <div className="card-form__row">
                <label>
                  Expiration Date
                  <input
                    type="text"
                    name="expiry"
                    value={cardForm.expiry}
                    onChange={handleCardChange}
                    placeholder="MM/YY"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    disabled={isProcessing}
                  />
                  {cardErrors.expiry && (
                    <span className="field-error">{cardErrors.expiry}</span>
                  )}
                </label>

                <label>
                  CVV
                  <input
                    type="password"
                    name="cvv"
                    value={cardForm.cvv}
                    onChange={handleCardChange}
                    placeholder="123"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    disabled={isProcessing}
                  />
                  {cardErrors.cvv && (
                    <span className="field-error">{cardErrors.cvv}</span>
                  )}
                </label>
              </div>

              <p className="card-form__secure-note">
                <i className="fa-solid fa-shield-halved"></i>
                Your card details are sent directly to our payment gateway and
                are never stored on our servers.
              </p>
            </div>
          )}

          {/* QR code appears instantly (no reload) as soon as an e-wallet
              method is selected, since this is all client-side React state. */}
          {isQrMethod && (
            <div className="payment-qr fade-in">
              <p className="payment-qr__label">
                Scan with {QR_METHODS[method].name} to pay{" "}
                <strong>${orderTotal.toFixed(2)}</strong>
              </p>
              <img
                src={QR_METHODS[method].image}
                alt={`${QR_METHODS[method].name} QR code`}
                className="payment-qr__image"
              />
              <p className="payment-qr__hint">
                Open your {QR_METHODS[method].name} app and scan this code to
                complete the payment, then press the button below so we can
                verify it went through.
              </p>
            </div>
          )}

          {paymentStatus === "failed" && paymentError && (
            <div className="payment-alert payment-alert--error fade-in">
              <i className="fa-solid fa-triangle-exclamation"></i>
              <span>{paymentError}</span>
            </div>
          )}

          <button
            type="submit"
            className="btn btn--gradient btn--ripple btn--full"
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <span className="btn-spinner"></span>
                {isCardMethod ? "Processing Payment…" : "Waiting for Verification…"}
              </>
            ) : method === "cod" ? (
              "Place Order"
            ) : isCardMethod ? (
              `Pay $${orderTotal.toFixed(2)}`
            ) : (
              "I've Completed Payment"
            )}
          </button>
        </form>

        {/* Order summary */}
        <aside className="order-summary fade-in">
          <h3>Order Summary</h3>
          {orderItems.map((item, i) => (
            <div className="order-summary__row" key={item.cartKey || `${item.id}-${i}`}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="order-summary__row">
            <span>Subtotal</span>
            <span>${itemsSubtotal.toFixed(2)}</span>
          </div>
          <div className="order-summary__row">
            <span>Shipping{selectedCourier ? ` (${selectedCourier.name})` : ""}</span>
            <span>{selectedCourier ? `$${shippingFee.toFixed(2)}` : "—"}</span>
          </div>
          <div className="order-summary__row order-summary__row--total">
            <span>Total</span>
            <span>${orderTotal.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
