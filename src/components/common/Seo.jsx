import { useEffect } from "react";
import { business } from "../../config/business";

export default function Seo({ title, description }) {
  useEffect(() => {
    document.title = `${title} | ${business.name}`;
    document
      .querySelector('meta[name="description"]')
      .setAttribute("content", description);
  }, [title, description]);
  return null;
}
