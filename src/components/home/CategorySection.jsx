import { Link } from "react-router-dom";
import { categories } from "../../data/categories";

export default function CategorySection() {
  return (
    <section className="section category-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Care for every day</p>
            <h2>
              Little Essentials.
              <br />
              Everyday Wellbeing.
            </h2>
          </div>
          <div className="section-heading-aside">
            <p>
              Explore healthcare and personal care,
              <br className="desktop-break" /> all in one familiar place.
            </p>
            <Link className="text-link" to="/products">
              Explore All Categories
            </Link>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link
              key={category.id}
              className="category-item"
              to={`/products?category=${category.id}`}
            >
              <div className="category-photo">
                <img
                  src={category.image}
                  alt={category.alt}
                  width="480"
                  height="400"
                  loading="lazy"
                />
              </div>
              <div className="category-title">
                <h3>{category.name}</h3>
                <span className="category-action">Explore category</span>
              </div>
            </Link>
          ))}
        </div>
        <p className="section-note">
          Suggested categories · Please check with the pharmacy for the current
          range and availability. Images are illustrative.
        </p>
      </div>
    </section>
  );
}
