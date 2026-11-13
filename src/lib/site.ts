export const site = {
  name: "Vetreria Ca' Lumina",
  shortName: "Ca' Lumina",
  tagline: "Vetro artistico di Murano dal 1920",
  description:
    "Vetreria Ca' Lumina, storica maison di vetro artistico di Murano fondata negli anni '20. Lampadari, sculture e oggetti in vetro soffiato, in collaborazione con designer contemporanei.",
  address: {
    street: "Fondamenta dei Vetrai, 00",
    city: "30141 Murano, Venezia",
    country: "Italia",
  },
  phone: "+39 041 000 0000",
  email: "info@calumina.it",
  hours: "Lun–Sab · 10:00–18:00",
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Chi siamo", href: "/chi-siamo" },
  { label: "Shop", href: "/shop" },
  { label: "Contatti", href: "/contatti" },
] as const;

export const footerLinks = [
  { label: "Spedizioni e resi", href: "/spedizioni" },
  { label: "Cura del vetro", href: "/cura-del-vetro" },
  { label: "Termini e condizioni", href: "/termini" },
  { label: "Privacy e cookie", href: "/privacy" },
] as const;
