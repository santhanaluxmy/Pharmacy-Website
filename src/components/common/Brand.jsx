import { Link } from "react-router-dom";
import { business } from "../../config/business";

// Vite picks up the official file as soon as it is supplied in this folder.
const logos = import.meta.glob("../../assets/logo/sunthary.png", {
  eager: true,
  query: "?url",
  import: "default",
});
const displays = import.meta.glob("../../assets/logo/sunthary-display.png", {
  eager: true,
  query: "?url",
  import: "default",
});
const logo = Object.values(displays)[0] || Object.values(logos)[0];

export default function Brand({ footer = false }) {
  return (
    <Link
      to="/"
      className={`brand ${footer ? "brand-footer" : ""}`}
      aria-label={`${business.name} home`}
    >
      {logo ? (
        <img src={logo} alt={business.name} className="official-logo" />
      ) : (
        <span className="business-name">
          Sunthary <span>Medical Store</span>
        </span>
      )}
    </Link>
  );
}
