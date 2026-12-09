// Point d'entrée Cloudflare Worker pour Kaenys :
// - GET  /api/region : détection automatique de zone tarifaire (Afrique / Europe)
// - POST /api/devis  : envoi des demandes de devis via l'API Resend
// - Autres routes    : site statique Astro généré dans ./dist (binding ASSETS)

import { onRequestPost as handleDevis } from './functions/api/devis';
import { onRequestGet as handleRegion } from './functions/api/region';

interface AssetsBinding {
  fetch(request: Request | string): Promise<Response>;
}

interface Env {
  ASSETS: AssetsBinding;
  RESEND_API_KEY: string;
  MAIL_FROM?: string;
  MAIL_TO?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/region' || url.pathname === '/api/region/') {
      if (request.method === 'GET' || request.method === 'HEAD') {
        return handleRegion({ request });
      }
      return new Response('Method Not Allowed', { status: 405 });
    }

    if (url.pathname === '/api/devis' || url.pathname === '/api/devis/') {
      if (request.method === 'POST') {
        try {
          return await handleDevis({ request, env });
        } catch (err) {
          console.error(
            JSON.stringify({
              event: 'devis_error',
              message: err instanceof Error ? err.message : String(err),
            }),
          );
          return new Response(JSON.stringify({ ok: false, error: 'server' }), {
            status: 500,
            headers: { 'content-type': 'application/json; charset=utf-8' },
          });
        }
      }
      return new Response('Method Not Allowed', { status: 405 });
    }

    return env.ASSETS.fetch(request);
  },
};
