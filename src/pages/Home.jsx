import { Link } from "react-router-dom";
import { Pill, Store, MessageCircle, MapPin } from "lucide-react";
import welcome from "../assets/images/pharmacist-female-hero.webp";
import care from "../assets/images/pharmacy-care.webp";
import Seo from "../components/common/Seo";
import CategorySection from "../components/home/CategorySection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import EnquiryBanner from "../components/common/EnquiryBanner";
import VisitSection from "../components/home/VisitSection";

const highlights = [
  {
    Icon: Pill,
    title: "Everyday essentials",
    text: "Healthcare & personal care",
  },
  { Icon: Store, title: "Your local pharmacy", text: "Here in Valvettithurai" },
  {
    Icon: MessageCircle,
    title: "A place to ask",
    text: "Product availability enquiries",
  },
  {
    Icon: MapPin,
    title: "Closer to home",
    text: "Visit our neighbourhood store",
  },
];

export default function Home() {
  return (
    <>
      <Seo
        title="Pharmacy in Valvettithurai"
        description="Welcome to Sunthary Medical Store, your neighbourhood pharmacy in Valvettithurai, Jaffna. Explore healthcare essentials for you and your family."
      />
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>
              Care You Can Trust,
              <br />
              <span>Close to Home.</span>
            </h1>
            <p className="hero-description">
              Your neighbourhood pharmacy in Valvettithurai, bringing everyday
              healthcare essentials closer to you and your family.
            </p>
            <div className="button-row">
              <Link to="/products" className="button button-primary">
                Explore Products
              </Link>
              <Link to="/contact" className="button button-outline">
                Contact Us
              </Link>
            </div>
            <p className="hero-local">
              <MapPin size={17} aria-hidden="true" />
              Valvettithurai, Jaffna, Sri Lanka
            </p>
          </div>
          <figure className="hero-figure">
            <img
              src={welcome}
              alt="A smiling adult female pharmacist in a white coat using a tablet in a bright pharmacy; illustrative stock photo, not Sunthary staff or premises"
              width="1400"
              height="931"
              fetchPriority="high"
            />
            <figcaption>
              <span>
                Illustrative stock photography · not our store or staff.
              </span>
              <span>
                Photo by{" "}
                <a
                  href="https://www.vecteezy.com/photo/9284278-portrait-of-female-pharmacist-using-tablet-in-a-modern-pharmacy-drugstore"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Tonefoto grapher on Vecteezy
                </a>
                .
              </span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section
        className="essentials-strip"
        aria-label="About your local pharmacy"
      >
        <div className="container essentials-grid">
          {highlights.map(({ Icon, title, text }) => (
            <div className="essential" key={title}>
              <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CategorySection />
      <section className="section about-home">
        <div className="container about-grid">
          <figure className="about-photo">
            <img
              src={care}
              alt="A pharmacist handing a medicine bottle to a customer; illustrative stock photography, not Sunthary staff"
              width="1400"
              height="933"
              loading="lazy"
            />
            <figcaption>
              Illustrative stock photography · not our store or staff
            </figcaption>
          </figure>
          <div className="about-copy">
            <p className="eyebrow">A familiar place for everyday care</p>
            <h2>
              A Local Pharmacy.
              <br />A Personal Connection.
            </h2>
            <p>
              For your family’s everyday healthcare needs, it helps to have a
              pharmacy close by.
            </p>
            <p>
              Sunthary Medical Store is here in Valvettithurai, Jaffna. Explore
              healthcare and personal care categories, then check with the
              pharmacy about the product you need.
            </p>
            <div className="about-line">
              <Store size={22} strokeWidth={1.5} aria-hidden="true" />
              <span>
                Sunthary Medical Store
                <strong>Here in your neighbourhood.</strong>
              </span>
            </div>
            <Link to="/about" className="button button-outline">
              Get to Know Sunthary
            </Link>
          </div>
        </div>
      </section>
      <FeaturedProducts />
      <EnquiryBanner />
      <VisitSection />
    </>
  );
}
