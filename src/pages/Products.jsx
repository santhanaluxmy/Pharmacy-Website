import { useSearchParams } from "react-router-dom";
import { Search, SearchX, X } from "lucide-react";
import { categories, categoryById } from "../data/categories";
import { filterProducts, getVisibleProducts } from "../data/products";
import { showDemoProducts } from "../config/business";
import Seo from "../components/common/Seo";
import PageIntro from "../components/common/PageIntro";
import ProductCard from "../components/products/ProductCard";
import CatalogueNotice from "../components/products/CatalogueNotice";
import EnquiryBanner from "../components/common/EnquiryBanner";

export default function Products() {
  const [params, setParams] = useSearchParams();
  const category = categoryById[params.get("category")]
    ? params.get("category")
    : "";
  const query = params.get("q") || "";
  const products = getVisibleProducts(showDemoProducts);
  const results = filterProducts(products, category, query);
  const updateFilter = (key, value) => {
    // The browser URL updates before a route transition finishes rendering.
    // Read it here so rapid search/filter changes preserve the latest selection.
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  return (
    <>
      <Seo
        title="Healthcare Products in Jaffna"
        description="Explore healthcare product categories at Sunthary Medical Store in Valvettithurai, Jaffna. Check with the pharmacy to confirm the current range and availability."
      />
      <PageIntro
        eyebrow="Products"
        title="Everyday Healthcare Essentials"
        description="Find everyday essentials for you and your family. Browse by category or search for the product you have in mind."
      />
      <section className="section catalogue-section">
        <div className="container">
          <div className="catalogue-toolbar">
            <div>
              <h2>Explore Products</h2>
              <p>Find a category or search for a product.</p>
            </div>
            <div className="search-field">
              <Search size={20} aria-hidden="true" />
              <label className="sr-only" htmlFor="product-search">
                Search products by name or category
              </label>
              <input
                id="product-search"
                type="search"
                placeholder="Search products or categories…"
                value={query}
                onChange={(event) => updateFilter("q", event.target.value)}
              />
              {query && (
                <button
                  onClick={() => updateFilter("q", "")}
                  aria-label="Clear search"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>
          <div className="catalogue-layout">
            <aside
              className="catalogue-sidebar"
              aria-label="Product category filters"
            >
              <h3>Categories</h3>
              <div className="filter-list">
                <button
                  className={!category ? "selected" : ""}
                  aria-pressed={!category}
                  onClick={() => updateFilter("category", "")}
                >
                  All Products
                </button>
                {categories.map((item) => (
                  <button
                    key={item.id}
                    className={category === item.id ? "selected" : ""}
                    aria-pressed={category === item.id}
                    onClick={() => updateFilter("category", item.id)}
                  >
                    <img
                      src={item.image}
                      alt=""
                      width="56"
                      height="56"
                      loading="lazy"
                    />
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
              <div className="sidebar-note">
                <p>Before you visit</p>
                <span>
                  Availability varies. Contact the pharmacy to check the product
                  you need.
                </span>
              </div>
            </aside>
            <div className="catalogue-results">
              {showDemoProducts && (
                <div className="demo-notice">
                  <span>Development preview</span> Demonstration products only.
                  Hidden in production.
                </div>
              )}
              <div className="results-summary">
                <p role="status">
                  {category ? categoryById[category].name : "All Products"}
                  <span>
                    {" "}
                    · {results.length}{" "}
                    {results.length === 1 ? "product" : "products"}
                  </span>
                </p>
                {(query || category) && (
                  <button
                    className="text-link"
                    onClick={() =>
                      setParams({}, { replace: true, preventScrollReset: true })
                    }
                  >
                    Reset filters
                  </button>
                )}
              </div>
              {results.length > 0 ? (
                <div className="product-grid catalogue-product-grid">
                  {results.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : products.length === 0 && !query ? (
                <CatalogueNotice />
              ) : (
                <div className="empty-state">
                  <SearchX size={42} strokeWidth={1.3} aria-hidden="true" />
                  <h3>No products found</h3>
                  <p>
                    Try a different name or category, or clear your filters.
                  </p>
                  <button
                    className="button button-outline"
                    onClick={() => setParams({})}
                  >
                    Reset filters
                  </button>
                </div>
              )}
              <p className="section-note">
                Suggested categories and illustrative photography do not confirm
                the store’s range or stock. No online purchasing is available.
              </p>
            </div>
          </div>
        </div>
      </section>
      <EnquiryBanner />
    </>
  );
}
