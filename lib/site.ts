export const site = {
  name: "Hariom Food Machinery & Tools",
  shortName: "Hariom",
  tagline: "All Kinds of Snacks (Namkeen) Processing Equipment",
  whatsapp: "919109915793",
  phoneDisplay: "+91 91099 15793",
  phoneHref: "tel:+919109915793",
  address: "80/1 Doulat Ganj, Indore, Madhya Pradesh 452007",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=80%2F1+Doulat+Ganj+Indore+Madhya+Pradesh+452007",
  gst: "23CTRPM6012L1ZE",
  iec: "CTRPM6012L",
  instagram: "https://www.instagram.com/hariom_food_machinery/",
  facebook: "https://www.facebook.com/profile.php?id=100090804505184",
};

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function productInquiry(productName: string, extra?: string) {
  return waLink(
    `Hello Hariom Food Machinery 👋\n\nI am interested in the *${productName}*.\nPlease share the price, delivery time and more details.${
      extra ? `\n\n${extra}` : ""
    }\n\n(Sent from hariom website)`,
  );
}
