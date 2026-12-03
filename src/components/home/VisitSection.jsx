import { Link } from "react-router-dom";
import { MapPin, Clock } from "lucide-react";
import { business } from "../../config/business";
import LocationPanel from "../common/LocationPanel";
import ContactActions from "../common/ContactActions";

export default function VisitSection() {
  return (
    <section className="section visit-section">
      <div className="container visit-grid">
        <div className="visit-copy">
          <p className="eyebrow">Here in your neighbourhood</p>
          <h2>Visit Our Pharmacy</h2>
          <p className="section-description">
            Everyday healthcare starts close to home. Find Sunthary Medical
            Store in Valvettithurai, Jaffna.
          </p>
          <div className="visit-detail">
            <MapPin aria-hidden="true" />
            <div>
              <h3>{business.name}</h3>
              <p>
                {business.address && (
                  <>
                    {business.address}
                    <br />
                  </>
                )}
                {business.location}
              </p>
            </div>
          </div>
          {business.openingHours.length > 0 && (
            <div className="visit-detail">
              <Clock aria-hidden="true" />
              <div>
                <h3>Opening Hours</h3>
                {business.openingHours.map((entry) => (
                  <p key={entry.days}>
                    {entry.days}: {entry.hours}
                  </p>
                ))}
              </div>
            </div>
          )}
          <ContactActions />
          <Link className="text-link" to="/contact">
            View Store & Contact Details
          </Link>
        </div>
        <LocationPanel />
      </div>
    </section>
  );
}
