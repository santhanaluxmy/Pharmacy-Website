// Enter only details confirmed by the business owner. Empty values stay off the site.
export const business = {
  name: "Sunthary Medical Store",
  locality: "Valvettithurai",
  region: "Jaffna",
  country: "Sri Lanka",
  location: "Valvettithurai, Jaffna, Sri Lanka",
  address: "",
  phone: "",
  whatsapp: "",
  email: "",
  openingHours: [], // Example shape: { days: 'Monday–Saturday', hours: 'confirmed hours' }
  mapsUrl: "", // Confirmed Google Maps place/directions URL only.
  mapsEmbedUrl: "", // Google Maps > Share > Embed a map > iframe src.
  socialLinks: [], // { label: 'Facebook', url: 'https://...' }
};

// Production builds never expose demonstration products, even if the URL is changed.
export const showDemoProducts = import.meta.env.DEV;

export function getContactLinks(details = business, product = "") {
  const phone = details.phone.replace(/[\s()-]/g, "");
  const whatsapp = details.whatsapp.replace(/[\s()+-]/g, "");
  const message = product
    ? `Hello Sunthary Medical Store, could you please confirm availability of ${product}?`
    : "Hello Sunthary Medical Store, I would like to enquire about product availability.";
  return {
    phone: /^\+?[1-9]\d{7,14}$/.test(phone) ? `tel:${phone}` : "",
    whatsapp: /^[1-9]\d{7,14}$/.test(whatsapp)
      ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`
      : "",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)
      ? `mailto:${details.email}`
      : "",
    maps: isGoogleMapsUrl(details.mapsUrl) ? details.mapsUrl : "",
    embed: isGoogleMapsUrl(details.mapsEmbedUrl) ? details.mapsEmbedUrl : "",
  };
}

function isGoogleMapsUrl(value) {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      ((["www.google.com", "google.com"].includes(url.hostname) &&
        url.pathname.startsWith("/maps")) ||
        url.hostname === "maps.google.com" ||
        url.hostname === "maps.app.goo.gl")
    );
  } catch {
    return false;
  }
}
