import { Link } from "react-router-dom";
import { Store, MessageCircle, MapPin } from "lucide-react";
import conversation from "../assets/images/pharmacy-conversation.webp";
import PageIntro from "../components/common/PageIntro";
import Seo from "../components/common/Seo";
import EnquiryBanner from "../components/common/EnquiryBanner";

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Sunthary Medical Store is your neighbourhood pharmacy in Valvettithurai, Jaffna. A local place for everyday healthcare and product enquiries."
      />
      <PageIntro
        eyebrow="About Us"
        title="A Neighbourhood Pharmacy. Close to Home."
        description="Everyday healthcare feels a little simpler when there’s a local place to turn."
      />
      <section className="section about-page">
        <div className="container about-grid">
          <figure className="about-photo">
            <img
              src={conversation}
              alt="A pharmacist talking with a customer in a pharmacy; illustrative stock photograph, not Sunthary premises or staff"
              width="1400"
              height="933"
            />
            <figcaption>
              Illustrative stock photography · not our store or staff
            </figcaption>
          </figure>
          <div className="about-copy">
            <p className="eyebrow">Hello from Sunthary</p>
            <h2>
              Everyday Care,
              <br />
              With a Local Connection.
            </h2>
            <p>
              Sunthary Medical Store is a neighbourhood pharmacy in
              Valvettithurai, Jaffna, Sri Lanka.
            </p>
            <p>
              Whether you’re looking for a familiar healthcare essential or
              enquiring about a personal care product, you can start with your
              local pharmacy.
            </p>
            <p>
              Have a particular product in mind? Check its name and availability
              with the store before visiting, so you can plan your trip.
            </p>
            <Link to="/contact" className="button button-primary">
              Visit Our Store
            </Link>
          </div>
        </div>
      </section>
      <section className="section approach-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A little closer to everyday life</p>
              <h2>Simple, Local & Personal</h2>
            </div>
            <p className="section-side-copy">
              A neighbourhood connection for you and your family.
            </p>
          </div>
          <div className="approach-grid">
            <article>
              <Store size={28} strokeWidth={1.5} aria-hidden="true" />
              <h3>Part of the neighbourhood</h3>
              <p>
                Find Sunthary Medical Store here in Valvettithurai, within the
                Jaffna community.
              </p>
            </article>
            <article>
              <MessageCircle size={28} strokeWidth={1.5} aria-hidden="true" />
              <h3>Start with an enquiry</h3>
              <p>
                Ask about a product and confirm its availability before making
                your journey.
              </p>
            </article>
            <article>
              <MapPin size={28} strokeWidth={1.5} aria-hidden="true" />
              <h3>Plan a local visit</h3>
              <p>
                Find store information and confirmed contact details to help
                with your next visit.
              </p>
            </article>
          </div>
        </div>
      </section>
      <EnquiryBanner />
    </>
  );
}
