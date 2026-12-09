// Détection de zone tarifaire via l'en-tête Cloudflare (sans cookies ni GPS).
// Afrique -> FCFA ; Europe / Diaspora -> EUR (tarifs doublés).

interface CFRequest extends Request {
  cf?: {
    country?: string;
    continent?: string;
  };
}

export async function onRequestGet({ request }: { request: Request }) {
  const cf = (request as CFRequest).cf;
  const continent = cf?.continent ?? '';
  const zone: 'africa' | 'europe' = continent === 'AF' ? 'africa' : 'europe';

  return new Response(JSON.stringify({ zone, country: cf?.country ?? null }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
};
