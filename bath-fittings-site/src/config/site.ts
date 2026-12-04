export const siteConfig = {
  brandName: "Aurelia Baths",
  logoText: "AURELIA",
  tagline: "Crafted for modern living.",
  currency: {
    locale: "en-IN",
    code: "INR",
  },
  hero: {
    eyebrow: "CRAFTED FOR MODERN LIVING",
    headlineLine1: "THE ART OF",
    headlineLine2: "EVERYDAY WATER",
    description: "Precision-engineered bath fittings designed for the modern home.",
    stages: [
      {
        index: 1,
        title: "Precision",
        text: "Every contour machined to tolerances measured in microns.",
        start: 0.26,
        end: 0.42,
      },
      {
        index: 2,
        title: "Finish",
        text: "Multi-layer PVD coating for a mirror surface that endures.",
        start: 0.46,
        end: 0.62,
      },
      {
        index: 3,
        title: "Flow",
        text: "Engineered waterways for whisper-quiet, consistent delivery.",
        start: 0.72,
        end: 0.86,
      },
    ],
  },
  contact: {
    email: "hello@aureliabaths.com",
    phone: "+91 98765 43210",
    whatsapp: "+91 98765 43210",
    address: "123 Design District, Mumbai, India",
  },
  // googleFormUrl = the form's .../formResponse URL; fields = the entry.XXXXXXX ids
  enquiry: {
    googleFormUrl: "",
    fields: {
      name: "",
      phone: "",
      email: "",
      product: "",
      message: "",
    },
  },
  social: [
    { label: "Instagram", url: "https://instagram.com" },
    { label: "Pinterest", url: "https://pinterest.com" },
  ],
};
