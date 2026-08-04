"use client";

import React, { useRef, useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";

// "Profile" tab of the Account dashboard — profile picture and personal
// info. This is a demo: saving just updates the user object held in
// AuthContext (and therefore localStorage), there's no backend involved.
// Note: password management is intentionally not part of this page.
export default function AccountProfile() {
  const { user, updateProfile, updateAvatar } = useAuth();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [avatarError, setAvatarError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  // Reads the chosen image file client-side and stores it as a data URL
  // — there's no backend to upload to in this demo.
  const handleAvatarPick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarError("");

    if (!file.type.startsWith("image/")) {
      setAvatarError("Please choose an image file.");
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setAvatarError("Image must be smaller than 3MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => updateAvatar(reader.result);
    reader.onerror = () => setAvatarError("Couldn't read that image, please try again.");
    reader.readAsDataURL(file);
  };

  return (
    <div className="account-panel">
      <div className="account-panel__header">
        <h2>My Profile</h2>
        {!editing && (
          <button className="btn btn--outline btn--ripple" onClick={() => setEditing(true)}>
            <i className="fa-solid fa-pen"></i> Edit
          </button>
        )}
      </div>

      {/* ---- Profile picture ---- */}
      <div className="avatar-uploader">
        <div className="avatar-uploader__preview">
          {user?.avatar ? (
            <img src={user.avatar} alt="Profile" />
          ) : (
            <i className="fa-solid fa-circle-user"></i>
          )}
        </div>
        <div>
          <button
            type="button"
            className="btn btn--outline btn--ripple"
            onClick={() => fileInputRef.current?.click()}
          >
            <i className="fa-solid fa-camera"></i> Change Photo
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleAvatarPick}
          />
          <p className="avatar-uploader__hint">JPG or PNG, up to 3MB.</p>
          {avatarError && <span className="field-error">{avatarError}</span>}
        </div>
      </div>

      {/* ---- Personal information ---- */}
      <form className="profile-form" onSubmit={handleSave}>
        <label>
          Full Name
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            disabled={!editing}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            disabled={!editing}
          />
        </label>

        <label>
          Phone Number
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g. 012 345 678"
            disabled={!editing}
          />
        </label>

        <label>
          Delivery Address
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Street, city, delivery notes..."
            rows={3}
            disabled={!editing}
          />
        </label>

        {editing && (
          <div className="profile-form__actions">
            <button type="submit" className="btn btn--gradient btn--ripple">
              Save Changes
            </button>
            <button
              type="button"
              className="btn btn--outline btn--ripple"
              onClick={() => {
                setForm({
                  name: user?.name || "",
                  email: user?.email || "",
                  phone: user?.phone || "",
                  address: user?.address || "",
                });
                setEditing(false);
              }}
            >
              Cancel
            </button>
          </div>
        )}

        {saved && <p className="profile-form__saved fade-in">Profile updated!</p>}
      </form>
    </div>
  );
}
