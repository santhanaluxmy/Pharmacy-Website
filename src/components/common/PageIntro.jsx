import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageIntro({ title, eyebrow, description }) {
  return (
    <section className="page-intro">
      <div className="container">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{eyebrow}</span>
        </nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="intro-description">{description}</p>
      </div>
    </section>
  );
}
