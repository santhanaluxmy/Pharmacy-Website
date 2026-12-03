import { PackageSearch } from "lucide-react";
import { Link } from "react-router-dom";

export default function CatalogueNotice() {
  return (
    <div className="catalogue-notice">
      <PackageSearch size={36} strokeWidth={1.4} aria-hidden="true" />
      <div>
        <h3>Our product information is being updated</h3>
        <p>
          Please check with the pharmacy about the product you need. The
          categories shown are a guide; they do not confirm stock or
          availability.
        </p>
        <Link to="/contact" className="text-link">
          View Store Information
        </Link>
      </div>
    </div>
  );
}
