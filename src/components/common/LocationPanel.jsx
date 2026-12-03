import { MapPin, Navigation } from "lucide-react";
import { business, getContactLinks } from "../../config/business";

export default function LocationPanel() {
  const links = getContactLinks();
  return (
    <div className="location-panel">
      {links.embed ? (
        <iframe
          title="Confirmed Sunthary Medical Store location on Google Maps"
          src={links.embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="location-placeholder">
          <div className="location-icon">
            <MapPin size={38} strokeWidth={1.3} aria-hidden="true" />
          </div>
          <p className="location-town">{business.locality}</p>
          <p>Jaffna, Sri Lanka</p>
          <div className="location-rule" />
          <p className="location-pending">
            The exact store location will be added
            <br className="desktop-break" /> once confirmed.
          </p>
        </div>
      )}
      {links.maps && (
        <a
          href={links.maps}
          className="button button-primary directions-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Navigation size={18} aria-hidden="true" />
          Get Directions
        </a>
      )}
    </div>
  );
}
