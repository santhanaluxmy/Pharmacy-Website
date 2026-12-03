import { Link } from "react-router-dom";
import { categoryById } from "../../data/categories";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          width="480"
          height="480"
        />
        {product.demo && <span className="sample-label">Sample product</span>}
      </div>
      <div className="product-info">
        <p className="product-category">
          {categoryById[product.categoryId].name}
        </p>
        <h3>{product.name}</h3>
        <Link
          className="product-enquiry"
          to={`/contact?product=${encodeURIComponent(product.name)}`}
        >
          Enquire for Availability
          <span className="sr-only"> of {product.name}</span>
        </Link>
      </div>
    </article>
  );
}
