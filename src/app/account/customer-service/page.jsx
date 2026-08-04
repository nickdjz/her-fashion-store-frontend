"use client";

import React, { useState } from "react";

const faqs = [
  {
    q: "How long does delivery take?",
    a: "Orders within Phnom Penh usually arrive within 1-2 business days. Provincial deliveries typically take 3-5 business days.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept credit/debit cards, ABA Pay, ACLEDA Pay, and Cash on Delivery at checkout.",
  },
  {
    q: "Can I return or exchange an item?",
    a: "Yes — unworn items with tags attached can be returned or exchanged within 7 days of delivery. Contact us to start a return.",
  },
  {
    q: "How do I track my order?",
    a: "Go to Account > My Orders to see the status of every order you've placed.",
  },
  {
    q: "Do you offer size exchanges?",
    a: "Yes, free size exchanges are available within 7 days as long as the item is unworn and in its original condition.",
  },
];

// "Customer Service" tab of the Account dashboard — contact details and a
// simple accordion FAQ.
export default function AccountCustomerService() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="account-panel">
      <h2>Customer Service</h2>

      <div className="customer-service__contact">
        <div className="customer-service__contact-item">
          <i className="fa-solid fa-phone"></i>
          <div>
            <p>Call Us</p>
            <span>+855 12 345 678</span>
          </div>
        </div>
        <div className="customer-service__contact-item">
          <i className="fa-solid fa-envelope"></i>
          <div>
            <p>Email Us</p>
            <span>hello@hersfashion.com</span>
          </div>
        </div>
        <div className="customer-service__contact-item">
          <i className="fa-brands fa-telegram"></i>
          <div>
            <p>Telegram</p>
            <span>@hersfashionstore</span>
          </div>
        </div>
        <div className="customer-service__contact-item">
          <i className="fa-regular fa-clock"></i>
          <div>
            <p>Support Hours</p>
            <span>Mon–Sat, 9am–6pm</span>
          </div>
        </div>
      </div>

      <h3 className="customer-service__faq-title">Frequently Asked Questions</h3>
      <div className="faq-list">
        {faqs.map((item, i) => (
          <div className={`faq-item ${openIndex === i ? "open" : ""}`} key={i}>
            <button
              type="button"
              className="faq-item__question"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
            >
              {item.q}
              <i className="fa-solid fa-chevron-down"></i>
            </button>
            {openIndex === i && <p className="faq-item__answer fade-in">{item.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
