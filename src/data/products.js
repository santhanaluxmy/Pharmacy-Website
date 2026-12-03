import { categoryById } from "./categories";

// Replace with owner-approved product records. Never add prices or stock guesses.
// A real record must have confirmed: true and demo: false to appear in production.
export const products = [
  {
    id: "sample-tablets",
    name: "Medicine tablets",
    categoryId: "medicines",
    featured: true,
    demo: true,
    confirmed: false,
  },
  {
    id: "sample-supplements",
    name: "Supplement bottles",
    categoryId: "vitamins-supplements",
    featured: true,
    demo: true,
    confirmed: false,
  },
  {
    id: "sample-personal-care",
    name: "Personal care essentials",
    categoryId: "personal-care",
    featured: true,
    demo: true,
    confirmed: false,
  },
  {
    id: "sample-thermometer",
    name: "Infrared thermometer",
    categoryId: "medical-equipment",
    featured: true,
    demo: true,
    confirmed: false,
  },
  {
    id: "sample-first-aid",
    name: "First aid supplies",
    categoryId: "first-aid",
    featured: false,
    demo: true,
    confirmed: false,
  },
  {
    id: "sample-baby-care",
    name: "Baby care accessories",
    categoryId: "mother-baby",
    featured: false,
    demo: true,
    confirmed: false,
  },
].map((product) => ({
  ...product,
  image: product.image || categoryById[product.categoryId].image,
  alt: product.alt || categoryById[product.categoryId].alt,
}));

export function getVisibleProducts(includeDemo = false) {
  return products.filter((product) =>
    product.demo ? includeDemo : product.confirmed,
  );
}

export function filterProducts(items, category = "", query = "") {
  const search = query.trim().toLocaleLowerCase();
  return items.filter((product) => {
    const matchesCategory = !category || product.categoryId === category;
    const text =
      `${product.name} ${categoryById[product.categoryId]?.name ?? ""}`.toLocaleLowerCase();
    return matchesCategory && text.includes(search);
  });
}
