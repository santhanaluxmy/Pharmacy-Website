import { Link } from "react-router-dom";
import { showDemoProducts } from "../../config/business";
import { getVisibleProducts } from "../../data/products";
import personalCareRoutine from "../../assets/images/personal-care-routine.webp";
import ProductCard from "../products/ProductCard";

export default function FeaturedProducts() {
  const featured = getVisibleProducts(showDemoProducts)
    .filter((product) => product.featured)
    .slice(0, 4);
  return (
    <section className="section featured-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">For you & your family</p>
            <h2>A Little Care Goes a Long Way.</h2>
          </div>
          <Link to="/products" className="text-link">
            Browse Healthcare Essentials
          </Link>
        </div>
        {featured.length ? (
          <>
            {featured.some((product) => product.demo) && (
              <div className="demo-notice">
                <span>Development preview</span> Sample products for
                demonstration only. These are not confirmed store products.
              </div>
            )}
            <div className="product-grid">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        ) : (
          <div className="care-showcase">
            <Link
              className="care-feature"
              to="/products?category=personal-care"
            >
              <img
                src={personalCareRoutine}
                alt="Illustrative personal care bottles"
                width="720"
                height="1080"
                loading="lazy"
              />
              <div>
                <p className="eyebrow">The everyday routine</p>
                <h3>
                  Make Space
                  <br />
                  for Personal Care.
                </h3>
                <span className="text-link">Explore Personal Care</span>
              </div>
            </Link>
            <div className="care-enquiry">
              <p className="eyebrow">Something in mind?</p>
              <h3>
                Let’s Start With
                <br />
                What You Need.
              </h3>
              <p>
                Looking for a particular healthcare product? Check with the
                pharmacy about the current range and availability.
              </p>
              <Link to="/contact" className="button button-outline">
                Store & Contact Details
              </Link>
            </div>
          </div>
        )}
        <p className="section-note">
          Product availability varies. Photography is illustrative; please
          confirm the product you need before visiting.
        </p>
      </div>
    </section>
  );
}
