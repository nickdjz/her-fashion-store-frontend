"use client";

import React, { useState } from "react";
import { useAuth } from "../../../context/AuthContext.jsx";

const emptyForm = { label: "Home", recipientName: "", phone: "", address: "" };

// "Addresses" tab of the Account dashboard — add, edit, remove, and set
// a default shipping address, used to pre-fill checkout in the future.
export default function AccountAddresses() {
  const { user, addAddress, updateAddress, removeAddress, setDefaultAddress } = useAuth();
  const addresses = user?.addresses || [];

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openNewForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
    setShowForm(true);
  };

  const openEditForm = (address) => {
    setForm({
      label: address.label,
      recipientName: address.recipientName,
      phone: address.phone,
      address: address.address,
    });
    setEditingId(address.id);
    setErrors({});
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.recipientName.trim()) newErrors.recipientName = "Recipient name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.address.trim()) newErrors.address = "Address is required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    if (editingId) {
      updateAddress(editingId, form);
    } else {
      addAddress(form);
    }
    setShowForm(false);
  };

  return (
    <div className="account-panel">
      <div className="account-panel__header">
        <h2>Shipping Addresses</h2>
        {!showForm && (
          <button className="btn btn--gradient btn--ripple" onClick={openNewForm}>
            <i className="fa-solid fa-plus"></i> Add Address
          </button>
        )}
      </div>

      {showForm && (
        <form className="profile-form address-form fade-in" onSubmit={handleSubmit}>
          <label>
            Label
            <input
              type="text"
              name="label"
              value={form.label}
              onChange={handleChange}
              placeholder="e.g. Home, Office"
            />
          </label>
          <label>
            Recipient Name
            <input
              type="text"
              name="recipientName"
              value={form.recipientName}
              onChange={handleChange}
              placeholder="e.g. Sokha Chan"
            />
            {errors.recipientName && (
              <span className="field-error">{errors.recipientName}</span>
            )}
          </label>
          <label>
            Phone Number
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="e.g. 012 345 678"
            />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </label>
          <label>
            Address
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Street, city, delivery notes..."
              rows={3}
            />
            {errors.address && <span className="field-error">{errors.address}</span>}
          </label>
          <div className="profile-form__actions">
            <button type="submit" className="btn btn--gradient btn--ripple">
              {editingId ? "Save Address" : "Add Address"}
            </button>
            <button
              type="button"
              className="btn btn--outline btn--ripple"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {addresses.length === 0 && !showForm ? (
        <div className="empty-state fade-in">
          <i className="fa-solid fa-location-dot"></i>
          <p>You haven't saved any shipping addresses yet.</p>
        </div>
      ) : (
        <div className="address-list">
          {addresses.map((a) => (
            <div className="address-card fade-in" key={a.id}>
              <div className="address-card__header">
                <span className="address-card__label">
                  <i className="fa-solid fa-location-dot"></i> {a.label}
                </span>
                {a.isDefault && <span className="address-card__default">Default</span>}
              </div>
              <p className="address-card__name">{a.recipientName}</p>
              <p className="address-card__phone">{a.phone}</p>
              <p className="address-card__address">{a.address}</p>
              <div className="address-card__actions">
                {!a.isDefault && (
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => setDefaultAddress(a.id)}
                  >
                    Set as Default
                  </button>
                )}
                <button type="button" className="link-btn" onClick={() => openEditForm(a)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="link-btn link-btn--danger"
                  onClick={() => removeAddress(a.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
