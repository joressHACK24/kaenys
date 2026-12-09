// Adapte automatiquement les prix affichés selon la localisation du visiteur :
// - Afrique -> FCFA
// - Europe / Diaspora -> euros (tarifs doublés)
// Sans sélecteur manuel, sans cookies ni demande de permission GPS.
// Paramètre d'aperçu facultatif : ?zone=af ou ?zone=eu

type Zone = 'africa' | 'europe';

const EUROPE_PREFIXES = ['Europe/', 'Atlantic/', 'America/', 'Asia/', 'Australia/', 'Pacific/'];

function guessZoneFromTimezone(): Zone {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.startsWith('Africa/')) return 'africa';
    if (EUROPE_PREFIXES.some((p) => tz.startsWith(p))) return 'europe';
  } catch {
    // Fallback par défaut Afrique
  }
  return 'africa';
}

function applyZone(zone: Zone) {
  document.documentElement.dataset.zone = zone;
  document.querySelectorAll<HTMLElement>('[data-price-fcfa]').forEach((el) => {
    const value = zone === 'europe' ? el.dataset.priceEur : el.dataset.priceFcfa;
    if (value) el.textContent = value;
  });
  document.querySelectorAll<HTMLElement>('[data-zone-text-af]').forEach((el) => {
    const value = zone === 'europe' ? el.dataset.zoneTextEu : el.dataset.zoneTextAf;
    if (value) el.textContent = value;
  });
}

export function initGeoPricing() {
  const targets = document.querySelectorAll('[data-price-fcfa], [data-zone-text-af]');
  if (!targets.length) return;

  const param = new URLSearchParams(location.search).get('zone');
  if (param === 'eu' || param === 'europe') {
    applyZone('europe');
    return;
  }
  if (param === 'af' || param === 'africa') {
    applyZone('africa');
    return;
  }

  // 1. Application immédiate via le fuseau horaire (zéro latence, fonctionne en local)
  applyZone(guessZoneFromTimezone());

  // 2. Confirmation silencieuse via Cloudflare Pages Edge (/api/region) en production
  fetch('/api/region', { headers: { accept: 'application/json' } })
    .then((r) => (r.ok ? r.json() : null))
    .then((data: { zone?: Zone } | null) => {
      if (data?.zone === 'africa' || data?.zone === 'europe') applyZone(data.zone);
    })
    .catch(() => {
      // En local ou hors-ligne, on garde la détection par fuseau horaire
    });
}
