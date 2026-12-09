import type { Lang } from '../i18n/ui';
import type { Service } from './services';

// Grille tarifaire officielle Kaenys :
// - Afrique : prix en FCFA
// - Europe / Diaspora : tarifs doublés en euros (détection automatique via localisation)

type L<T> = Record<Lang, T>;

export interface Plan {
  service: Service['id'];
  name: L<string>;
  from: number | null;
  fromEur: number | null;
  unit?: L<string>;
  features: L<string[]>;
}

export interface ReadyPack {
  name: L<string>;
  detail: L<string>;
  fcfa: number;
  eur: number;
  service: Service['id'];
  /** Restreint l'affichage à une zone tarifaire précise (ex. fêtes camerounaises). */
  zoneOnly?: 'africa' | 'europe';
}

/** Les packs clés en main disparaissent automatiquement du site dès le 1er janvier 2027. */
export const READY_PACKS_EXPIRES_AT = '2027-01-01T00:00:00Z';

export const plans: Plan[] = [
  {
    service: 'design',
    name: { fr: 'Identité visuelle', en: 'Brand identity' },
    from: 85000,
    fromEur: 260,
    features: {
      fr: ['Logo (2 pistes & 2 retouches)', 'Charte graphique complète', '3 visuels prêts à publier'],
      en: ['Logo (2 concepts & 2 revisions)', 'Brand guidelines', '3 ready-to-post visuals'],
    },
  },
  {
    service: 'community',
    name: { fr: 'Réseaux sociaux', en: 'Social media' },
    from: 40000,
    fromEur: 120,
    unit: { fr: '/ mois', en: '/ month' },
    features: {
      fr: ['Calendrier éditorial mensuel', 'Visuels & publications régulières', 'Rapport clair chaque mois'],
      en: ['Monthly content calendar', 'Regular visuals & scheduled posts', 'Clear monthly report'],
    },
  },
  {
    service: 'video',
    name: { fr: 'Montage vidéo', en: 'Video editing' },
    from: 30000,
    fromEur: 90,
    features: {
      fr: ['Vidéo courte (30 à 60 s)', 'Montage, sous-titres & musique', 'Formats réseaux inclus'],
      en: ['Short video (30 to 60 s)', 'Editing, subtitles & music', 'Social formats included'],
    },
  },
  {
    service: 'web',
    name: { fr: 'Site Express', en: 'Express website' },
    from: 60000,
    fromEur: 180,
    features: {
      fr: ['Page de vente rapide sur mobile', 'Formulaire & bouton WhatsApp', 'Fiche Google offerte'],
      en: ['Fast mobile-first landing page', 'Contact form & WhatsApp button', 'Free Google Business profile'],
    },
  },
  {
    service: 'ai',
    name: { fr: 'Solutions IA', en: 'AI solutions' },
    from: 75000,
    fromEur: 230,
    features: {
      fr: ['Assistant WhatsApp 24/7', 'Automatisation des tâches', 'Mise en place & prise en main'],
      en: ['24/7 WhatsApp assistant', 'Workflow automation', 'Full setup & handover'],
    },
  },
  {
    service: 'training',
    name: { fr: 'Formation', en: 'Training' },
    from: 25000,
    fromEur: 75,
    unit: { fr: '/ session', en: '/ session' },
    features: {
      fr: ['Atelier pratique sur vos cas', 'Support de cours remis', 'À Douala ou en ligne'],
      en: ['Hands-on workshop on your cases', 'Course materials included', 'In Douala or online'],
    },
  },
];

export const readyPacks: ReadyPack[] = [
  {
    name: { fr: 'Pack Démarrage 2027', en: '2027 Launch Pack' },
    detail: { fr: '1 mois complet de contenus, sans engagement', en: '1 full month of content, no commitment' },
    fcfa: 75000,
    eur: 230,
    service: 'community',
  },
  {
    name: { fr: 'Pack Identité', en: 'Brand Identity Pack' },
    detail: { fr: 'Logo + charte graphique + 3 visuels', en: 'Logo + brand guide + 3 visuals' },
    fcfa: 85000,
    eur: 260,
    service: 'design',
  },
  {
    name: { fr: 'Site Express', en: 'Express Website' },
    detail: { fr: 'Page de vente + fiche Google offerte', en: 'Landing page + free Google Business profile' },
    fcfa: 60000,
    eur: 180,
    service: 'web',
  },
  {
    name: { fr: 'Pack Fêtes', en: 'Holiday Pack' },
    detail: { fr: '3 visuels + 1 vidéo de vœux', en: '3 visuals + 1 greetings video' },
    fcfa: 40000,
    eur: 120,
    service: 'video',
  },
  {
    name: { fr: 'Packs 8 mars & 20 mai', en: 'March 8 & May 20 Packs' },
    detail: { fr: '1 visuel + 1 vidéo dédiée (chacun)', en: '1 visual + 1 dedicated video (each)' },
    fcfa: 30000,
    eur: 90,
    service: 'design',
    zoneOnly: 'africa',
  },
];

export const formatFCFA = (n: number, lang: Lang) =>
  `${new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US').format(n)} FCFA`;

export const formatEUR = (n: number, lang: Lang) =>
  lang === 'fr'
    ? `${new Intl.NumberFormat('fr-FR').format(n)} €`
    : `€${new Intl.NumberFormat('en-US').format(n)}`;
