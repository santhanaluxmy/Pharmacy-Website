import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import ContactActions from "./ContactActions";
import { getContactLinks } from "../../config/business";

export default function EnquiryBanner() {
  const links = getContactLinks();
  return (
    <section className="enquiry-banner">
      <div className="container enquiry-inner">
        <div className="enquiry-copy">
          <MessageCircle size={36} strokeWidth={1.4} aria-hidden="true" />
          <div>
            <h2>Looking for a Healthcare Product?</h2>
            <p>
              Contact our pharmacy to enquire about product availability before
              visiting.
            </p>
          </div>
        </div>
        {links.phone || links.whatsapp || links.email ? (
          <ContactActions />
        ) : (
          <Link to="/contact" className="button button-primary">
            Store & Contact Details
          </Link>
        )}
      </div>
    </section>
  );
}
