// Coordonnées et réglages globaux de Kaenys.
export const SITE = {
  name: 'Kaenys',
  url: 'https://kaenys.com',
  email: 'contact@kaenys.com',
  // Numéro WhatsApp au format international, sans + ni espaces
  whatsapp: '237698479649',
  whatsappDisplay: '+237 698 47 96 49',
  // Numéro pour appeler
  phone: '+237 697 53 52 63',
  city: 'Douala',
  country: 'CM',
  social: {
    instagram: 'https://www.instagram.com/kaenys.',
    facebook: '',
    linkedin: 'https://www.linkedin.com/company/kaenys-1235/',
  },
  // Jeton Cloudflare Web Analytics (à activer depuis le tableau de bord Cloudflare si souhaité)
  cfAnalyticsToken: '',
} as const;

export const whatsappLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
