import medicines from "../assets/images/medicines-calm.webp";
import supplements from "../assets/images/supplements.webp";
import personalCare from "../assets/images/personal-care.webp";
import babyCare from "../assets/images/baby-care.webp";
import firstAid from "../assets/images/first-aid.webp";
import equipment from "../assets/images/equipment.webp";

// Suggested browsing categories; the owner must confirm the store's actual range.
export const categories = [
  {
    id: "medicines",
    name: "Medicines",
    image: medicines,
    alt: "White tablets on a pale blue surface, illustrative stock photograph",
  },
  {
    id: "vitamins-supplements",
    name: "Vitamins & Supplements",
    image: supplements,
    alt: "Medicine and supplement bottles, illustrative stock photograph",
  },
  {
    id: "personal-care",
    name: "Personal Care",
    image: personalCare,
    alt: "Personal care pump bottles on a white surface",
  },
  {
    id: "mother-baby",
    name: "Mother & Baby Care",
    image: babyCare,
    alt: "Baby care accessories and a pacifier, illustrative stock photograph",
  },
  {
    id: "first-aid",
    name: "First Aid Essentials",
    image: firstAid,
    alt: "Bandages, scissors and first aid supplies",
  },
  {
    id: "medical-equipment",
    name: "Medical Equipment",
    image: equipment,
    alt: "An infrared thermometer held in gloved hands",
  },
];
export const categoryById = Object.fromEntries(
  categories.map((category) => [category.id, category]),
);
