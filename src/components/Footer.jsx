import React from "react";
import Link from "next/link";

// Site-wide footer: brand blurb, quick links, categories, contact info
// and social media icons.
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__col">
          <h3 className="footer__logo">Her<span>'s</span></h3>
          <p>
            Premium women's fashion designed for confidence — thoughtfully
            made, effortlessly styled.
          </p>
          <div className="footer__socials">
            <a href="https://www.instagram.com/nickdjz?igsh=MTBteTRuMDdtdHBoMg%3D%3D&utm_source=qr" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
            <a href="https://www.facebook.com/share/1cxXsvmZVG/?mibextid=wwXIfr" aria-label="Facebook"><i className="fa-brands fa-facebook"></i></a>
            <a href="https://www.tiktok.com/@nothinggonnali3" aria-label="TikTok"><i className="fa-brands fa-tiktok"></i></a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/cart">Cart</Link>
          <Link href="/account">Account</Link>
        </div>

        <div className="footer__col">
          <h4>Categories</h4>
          <Link href="/products?category=Jeans">Jeans</Link>
          <Link href="/products?category=Dresses">Dresses</Link>
          <Link href="/products?category=Skirts">Skirts</Link>
          <Link href="/products?category=T-Shirts">T-Shirts</Link>
        </div>

        <div className="footer__col">
          <h4>Contact Us</h4>
          <p><i className="fa-solid fa-location-dot"></i> Samdech Monireth blvd (271), Phnom Penh</p>
          <p><i className="fa-solid fa-phone"></i> +855 113 953 29</p>
          <p><i className="fa-solid fa-envelope"></i> Sreymanich2007@gmail.com</p>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Her's Fashion Store. All rights reserved.</p>
      </div>
    </footer>
  );
}
