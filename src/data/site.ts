export const SITE = {
  name: "Alessandra Dias",
  tagline: "Método Bizu Pro TAF",
  /** Número WhatsApp: 55 + DDD + número */
  whatsappNumber: "5549988186049",
  whatsappMessage:
    "Oi Alessandra! Quero que me ajude a passar no TAF. Vim do seu site!",
  instagram: "https://instagram.com/alessandradias",
  email: "contato@alessandradias.com.br",
} as const;

export function whatsappLink() {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
}
