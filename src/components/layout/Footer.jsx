import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { business, getContactLinks } from "../../config/business";
import { categories } from "../../data/categories";
import Brand from "../common/Brand";

export default function Footer() {
  const links = getContactLinks();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand footer />
            <p>
              Your neighbourhood pharmacy for everyday healthcare enquiries in
              Valvettithurai.
            </p>
            <span className="footer-place">
              <MapPin size={16} aria-hidden="true" />
              Valvettithurai, Jaffna
            </span>
          </div>
          <div>
            <h2>Quick Links</h2>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/products">Products</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Explore Categories</h2>
            <ul>
              {categories.map((category) => (
                <li key={category.id}>
                  <Link to={`/products?category=${category.id}`}>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Visit Our Pharmacy</h2>
            <p>
              {business.name}
              <br />
              {business.address || business.locality}
              <br />
              {business.address ? business.location : "Jaffna, Sri Lanka"}
            </p>
            {links.phone && <a href={links.phone}>{business.phone}</a>}
            {links.email && (
              <a className="footer-contact" href={links.email}>
                {business.email}
              </a>
            )}
            {business.openingHours.length > 0 && (
              <ul className="footer-hours">
                {business.openingHours.map((entry) => (
                  <li key={entry.days}>
                    {entry.days}
                    <br />
                    {entry.hours}
                  </li>
                ))}
              </ul>
            )}
            {business.socialLinks
              .filter((item) => /^https:\/\//.test(item.url))
              .map((item) => (
                <a
                  className="footer-contact"
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label}
                </a>
              ))}
            <Link className="footer-contact text-link" to="/contact">
              Store information
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <p>Healthcare, closer to home.</p>
        </div>
      </div>
    </footer>
  );
}
