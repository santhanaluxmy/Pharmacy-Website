import { Link } from "react-router-dom";
import { MapPinOff } from "lucide-react";
import Seo from "../components/common/Seo";

export default function NotFound() {
  return (
    <section className="not-found container">
      <Seo
        title="Page Not Found"
        description="This page could not be found. Return to Sunthary Medical Store’s homepage or browse healthcare product categories."
      />
      <MapPinOff size={48} strokeWidth={1.2} aria-hidden="true" />
      <p className="eyebrow">Page not found · 404</p>
      <h1>
        Let’s Get You Back
        <br />
        to Familiar Ground.
      </h1>
      <p>
        The page you’re looking for may have moved or the link may be incorrect.
      </p>
      <div className="button-row">
        <Link to="/" className="button button-primary">
          Back to Home
        </Link>
        <Link to="/products" className="button button-outline">
          Explore Products
        </Link>
      </div>
    </section>
  );
}
