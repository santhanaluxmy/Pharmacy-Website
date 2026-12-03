import { useSearchParams } from "react-router-dom";
import { MapPin, Phone, Clock, MessageCircle, Info } from "lucide-react";
import { business, getContactLinks } from "../config/business";
import Seo from "../components/common/Seo";
import PageIntro from "../components/common/PageIntro";
import ContactActions from "../components/common/ContactActions";
import LocationPanel from "../components/common/LocationPanel";

export default function Contact() {
  const [params] = useSearchParams();
  const product = (params.get("product") || "").slice(0, 180);
  const links = getContactLinks(undefined, product);
  return (
    <>
      <Seo
        title="Contact & Visit Us"
        description="Find Sunthary Medical Store in Valvettithurai, Jaffna, Sri Lanka. View confirmed pharmacy contact details and store information."
      />
      <PageIntro
        eyebrow="Contact Us"
        title="Let’s Make Your Next Visit Easier"
        description="Looking for a healthcare product? Check with the pharmacy about availability before visiting."
      />
      <section className="section contact-section">
        <div className="container">
          {product && (
            <div className="enquiry-context">
              <MessageCircle size={23} aria-hidden="true" />
              <div>
                <h2>Your product enquiry</h2>
                <p>{product}</p>
                <span>
                  Please confirm the exact product and availability with the
                  pharmacy.
                </span>
              </div>
            </div>
          )}
          <div className="contact-grid">
            <div>
              <p className="eyebrow">Here in Valvettithurai</p>
              <h2>Sunthary Medical Store</h2>
              <p className="section-description">
                A neighbourhood pharmacy in Jaffna, Sri Lanka.
              </p>
              <div className="contact-detail">
                <MapPin size={23} aria-hidden="true" />
                <div>
                  <h3>Visit Our Pharmacy</h3>
                  <p>
                    {business.address && (
                      <>
                        {business.address}
                        <br />
                      </>
                    )}
                    {business.location}
                  </p>
                  {!business.address && (
                    <p className="detail-note">
                      Full street address will be shared once confirmed.
                    </p>
                  )}
                </div>
              </div>
              {links.phone || links.whatsapp || links.email ? (
                <div className="contact-detail">
                  <Phone size={23} aria-hidden="true" />
                  <div>
                    <h3>Contact the Pharmacy</h3>
                    {links.phone && <p>{business.phone}</p>}
                    {links.email && <p>{business.email}</p>}
                    <ContactActions product={product} />
                  </div>
                </div>
              ) : (
                <div className="contact-detail">
                  <Phone size={23} aria-hidden="true" />
                  <div>
                    <h3>Phone & Online Enquiries</h3>
                    <p className="detail-note">
                      Contact details will be added once confirmed. Online
                      enquiries are not available yet.
                    </p>
                  </div>
                </div>
              )}
              <div className="contact-detail">
                <Clock size={23} aria-hidden="true" />
                <div>
                  <h3>Opening Hours</h3>
                  {business.openingHours.length > 0 ? (
                    <dl className="opening-hours">
                      {business.openingHours.map((entry) => (
                        <div key={entry.days}>
                          <dt>{entry.days}</dt>
                          <dd>{entry.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p className="detail-note">
                      Our confirmed opening hours will be shared here.
                    </p>
                  )}
                </div>
              </div>
            </div>
            <LocationPanel />
          </div>
          <div className="contact-help">
            <Info size={23} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <h2>A note about product enquiries</h2>
              <p>
                Ask about product names and availability. Please do not send
                prescriptions, medical histories or other sensitive health
                information through general enquiry channels.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
