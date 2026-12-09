import type { Lang } from '../i18n/ui';

export type LegalKey = 'legal' | 'privacy' | 'terms';

interface Doc {
  title: string;
  description: string;
  updated: string;
  draftNote?: string;
  sections: { h: string; p: string[] }[];
}

export const legal: Record<LegalKey, Record<Lang, Doc>> = {
  legal: {
    fr: {
      title: 'Mentions légales',
      description: 'Mentions légales du site kaenys.com : éditeur, hébergement et propriété intellectuelle.',
      updated: '9 décembre 2026',
      sections: [
        {
          h: 'Éditeur du site',
          p: [
            'Kaenys est une jeune startup et studio digital indépendant fondé et opéré entre Douala (Cameroun) et l’Allemagne. L’immatriculation officielle de la société (NIU / RCCM) est en cours de formalisation et sera publiée ici dès son obtention.',
            'Responsables de la publication : Joress Fritz Nyam Fotso et Bryan Nlend Biheguel Linkholn.',
            'Contact : <a href="mailto:contact@kaenys.com">contact@kaenys.com</a> · WhatsApp : +237 698 47 96 49.',
          ],
        },
        {
          h: 'Hébergement',
          p: [
            'Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis — <a href="https://www.cloudflare.com" rel="noopener">cloudflare.com</a>.',
          ],
        },
        {
          h: 'Propriété intellectuelle',
          p: [
            'Les textes, logos, visuels, animations et vidéos de ce site appartiennent à Kaenys ou à ses clients, qui en ont autorisé la diffusion. Toute reproduction sans accord écrit préalable est interdite.',
          ],
        },
        {
          h: 'Mesure d’audience',
          p: [
            'Le site n’utilise pas de cookies publicitaires ni de traceurs tiers. Les statistiques de visite, lorsqu’elles sont activées, reposent sur Cloudflare Web Analytics, un outil sans cookies qui ne collecte aucune donnée permettant de vous identifier.',
          ],
        },
      ],
    },
    en: {
      title: 'Legal notice',
      description: 'Legal notice for kaenys.com: publisher, hosting and intellectual property.',
      updated: '9 December 2026',
      sections: [
        {
          h: 'Publisher',
          p: [
            'Kaenys is an independent digital startup and creative studio operating between Douala (Cameroon) and Germany. Formal company registration details will be published on this page as soon as incorporation is completed.',
            'Publication managers: Joress Fritz Nyam Fotso and Bryan Nlend Biheguel Linkholn.',
            'Contact: <a href="mailto:contact@kaenys.com">contact@kaenys.com</a> · WhatsApp: +237 698 47 96 49.',
          ],
        },
        {
          h: 'Hosting',
          p: [
            'Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, United States — <a href="https://www.cloudflare.com" rel="noopener">cloudflare.com</a>.',
          ],
        },
        {
          h: 'Intellectual property',
          p: [
            'The text, logos, visuals, animations and videos on this site belong to Kaenys or to its clients, who have authorised their publication. Any reproduction without prior written consent is prohibited.',
          ],
        },
        {
          h: 'Audience measurement',
          p: [
            'This site does not use advertising cookies or third-party trackers. When enabled, visit statistics rely on Cloudflare Web Analytics, a cookie-free tool that collects no personally identifiable data.',
          ],
        },
      ],
    },
  },
  privacy: {
    fr: {
      title: 'Politique de confidentialité',
      description: 'Comment Kaenys collecte et protège les données personnelles transmises par le formulaire de contact.',
      updated: '9 décembre 2026',
      sections: [
        {
          h: 'Données collectées',
          p: [
            'Lorsque vous remplissez le formulaire de devis, nous recevons : votre nom, votre entreprise (facultatif), votre e-mail, votre numéro de téléphone ou WhatsApp, le service souhaité, votre budget approximatif (facultatif), la description de votre besoin et, le cas échéant, une pièce jointe.',
          ],
        },
        {
          h: 'Utilisation',
          p: [
            'Ces informations servent uniquement à répondre à votre demande et à établir un devis. Elles ne sont ni vendues ni cédées à des tiers.',
          ],
        },
        {
          h: 'Conservation',
          p: [
            'Nous conservons vos données le temps nécessaire au traitement de votre demande, puis au maximum 3 ans après notre dernier échange, sauf obligation légale contraire.',
          ],
        },
        {
          h: 'Prestataires techniques',
          p: [
            'L’acheminement des messages du formulaire de contact est assuré par Resend. Le site et ses fonctions techniques sont hébergés par Cloudflare.',
          ],
        },
        {
          h: 'Vos droits',
          p: [
            'Vous pouvez demander l’accès, la rectification ou la suppression de vos données à tout moment en écrivant à <a href="mailto:contact@kaenys.com">contact@kaenys.com</a>. Ces droits s’appliquent conformément à la réglementation camerounaise sur la protection des données et, pour les visiteurs européens, au RGPD.',
          ],
        },
        {
          h: 'Cookies',
          p: [
            'Ce site n’utilise pas de cookies de suivi. Aucune bannière publicitaire ni pistage comportemental n’est présent.',
          ],
        },
      ],
    },
    en: {
      title: 'Privacy policy',
      description: 'How Kaenys collects and protects personal data sent through the contact form.',
      updated: '9 December 2026',
      sections: [
        {
          h: 'Data we collect',
          p: [
            'When you fill in the quote form, we receive: your name, your company (optional), your email, your phone or WhatsApp number, the service you need, your approximate budget (optional), a description of your needs and, if provided, an attachment.',
          ],
        },
        {
          h: 'How we use it',
          p: [
            'This information is used only to reply to your request and prepare a quote. It is never sold or shared with third parties.',
          ],
        },
        {
          h: 'Retention',
          p: [
            'We keep your data for as long as needed to handle your request, then for no more than 3 years after our last exchange, unless the law requires otherwise.',
          ],
        },
        {
          h: 'Technical providers',
          p: [
            'Contact form emails are delivered via Resend. The website and its server functions are hosted on Cloudflare.',
          ],
        },
        {
          h: 'Your rights',
          p: [
            'You can request access to, correction of or deletion of your data at any time by writing to <a href="mailto:contact@kaenys.com">contact@kaenys.com</a>. These rights apply under Cameroonian data protection law and, for European visitors, under the GDPR.',
          ],
        },
        {
          h: 'Cookies',
          p: [
            'This site does not use tracking cookies. No advertising banners or behavioural trackers are installed.',
          ],
        },
      ],
    },
  },
  terms: {
    fr: {
      title: 'Conditions de vente',
      description: 'Conditions générales de vente des prestations de Kaenys.',
      updated: '9 décembre 2026',
      sections: [
        {
          h: 'Devis et commande',
          p: [
            'Chaque prestation fait l’objet d’un devis gratuit, détaillé et valable 30 jours. La commande est confirmée par l’acceptation écrite du devis et le versement d’un acompte de 50 % à la signature.',
          ],
        },
        {
          h: 'Prix et paiement',
          p: [
            'Les tarifs sont exprimés en francs CFA (FCFA) pour les clients basés en Afrique et en euros (EUR) pour les clients de la diaspora et d’Europe. Les montants affichés « à partir de » sont indicatifs ; seul le devis signé fait foi.',
            'Le règlement s’effectue par Mobile Money (Orange Money, MTN MoMo) ou virement bancaire selon l’échéancier du devis. Pour les abonnements mensuels, le solde est dû le 5 de chaque mois ; la production est suspendue après 10 jours de retard de paiement.',
          ],
        },
        {
          h: 'Abonnements et retouches',
          p: [
            'Les packs mensuels de gestion de contenu font l’objet d’un engagement initial de 3 mois, renouvelable par accord écrit, avec un préavis de résiliation de 30 jours.',
            'Deux séries de retouches sont incluses par livrable ; les contenus soumis pour validation sans réponse sous 48 h ouvrées sont réputés validés. Le budget publicitaire payé aux plateformes (Meta, Google, LinkedIn) reste à la charge du client.',
          ],
        },
        {
          h: 'Délais et formations',
          p: [
            'Les délais indiqués courent à compter de la réception de l’acompte et des éléments nécessaires fournis par le client. Une livraison urgente sous 48 h peut faire l’objet d’une majoration de 30 %.',
            'Pour les ateliers et formations, l’inscription est confirmée à réception du règlement ; tout report demandé au moins 48 h à l’avance est replanifié sans frais.',
          ],
        },
        {
          h: 'Propriété et portfolio',
          p: [
            'Les droits d’utilisation des livrables sont transférés au client après paiement intégral. Kaenys ne publie les travaux réalisés dans son portfolio qu’avec l’accord écrit du client.',
          ],
        },
      ],
    },
    en: {
      title: 'Terms of sale',
      description: 'General terms of sale for Kaenys services.',
      updated: '9 December 2026',
      sections: [
        {
          h: 'Quotes and orders',
          p: [
            'Every project is covered by a free, itemised quote valid for 30 days. Work begins upon written approval of the quote and payment of a 50% deposit.',
          ],
        },
        {
          h: 'Prices and payment',
          p: [
            'Prices are quoted in CFA francs (FCFA) for clients based in Africa and in euros (EUR) for diaspora and European clients. “From” prices are indicative; only the signed quote is binding.',
            'Payment is accepted via Mobile Money (Orange Money, MTN MoMo) or bank transfer according to the agreed schedule. For monthly retainers, payment is due by the 5th of each month; production pauses after 10 days of overdue payment.',
          ],
        },
        {
          h: 'Retainers and revisions',
          p: [
            'Monthly content packages carry an initial 3-month commitment, renewable by written agreement, with 30 days written notice to cancel.',
            'Two rounds of revisions are included per deliverable; deliverables awaiting client feedback for more than 48 business hours are deemed approved. Paid media spend (Meta, Google, LinkedIn) is billed directly by the platforms to the client.',
          ],
        },
        {
          h: 'Timelines and training',
          p: [
            'Quoted timelines start once the deposit and required client assets are received. Rush 48-hour delivery may carry a 30% surcharge.',
            'Workshop and training seats are confirmed upon payment; rescheduling requested at least 48 hours in advance is accommodated at no extra cost.',
          ],
        },
        {
          h: 'Ownership and portfolio',
          p: [
            'Usage rights to final deliverables transfer to the client upon full payment. Kaenys displays completed client work in its portfolio only with prior written permission.',
          ],
        },
      ],
    },
  },
};
