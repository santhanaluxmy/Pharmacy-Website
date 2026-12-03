import { Phone, MessageCircle, Mail } from "lucide-react";
import { getContactLinks } from "../../config/business";

export default function ContactActions({
  product = "",
  showUnavailable = false,
}) {
  const links = getContactLinks(undefined, product);
  const available = links.phone || links.whatsapp || links.email;
  return (
    <>
      {available && (
        <div className="button-row contact-actions">
          {links.phone && (
            <a className="button button-primary" href={links.phone}>
              <Phone size={18} aria-hidden="true" />
              Call Pharmacy
            </a>
          )}
          {links.whatsapp && (
            <a
              className="button button-outline"
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp Enquiry
            </a>
          )}
          {links.email && (
            <a className="button button-outline" href={links.email}>
              <Mail size={18} aria-hidden="true" />
              Email Pharmacy
            </a>
          )}
        </div>
      )}
      {!available && showUnavailable && (
        <p className="availability-note">
          Phone and online enquiry details will be shared here once confirmed.
        </p>
      )}
    </>
  );
}
