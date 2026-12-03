import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-500.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "./styles/index.css";
import App from "./App";
import { business } from "./config/business";

const favicons = import.meta.glob("./assets/logo/favicon.png", {
  eager: true,
  query: "?url",
  import: "default",
});
if (Object.values(favicons)[0]) {
  const favicon = document.createElement("link");
  favicon.rel = "icon";
  favicon.type = "image/png";
  favicon.href = Object.values(favicons)[0];
  document.head.appendChild(favicon);
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Pharmacy",
  name: business.name,
  address: {
    "@type": "PostalAddress",
    addressLocality: business.locality,
    addressRegion: business.region,
    addressCountry: "LK",
    ...(business.address ? { streetAddress: business.address } : {}),
  },
  ...(business.phone ? { telephone: business.phone } : {}),
  ...(business.email ? { email: business.email } : {}),
};
const schema = document.createElement("script");
schema.type = "application/ld+json";
schema.textContent = JSON.stringify(structuredData);
document.head.appendChild(schema);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
