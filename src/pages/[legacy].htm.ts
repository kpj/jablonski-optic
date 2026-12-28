import type { APIRoute, GetStaticPaths } from 'astro';
import { withBase } from '../utils/url';

const legacyRedirects: Record<string, string> = {
  index: '/',
  team: '/team/',
  aktuelles: '/',
  wowannwie: '/kontakt/',
  polaskop: '/polaskop/',
  labels: '/labels/',
  dsgvo: '/datenschutz/',
  impressum: '/impressum/',
};

export const getStaticPaths: GetStaticPaths = () => {
  return Object.entries(legacyRedirects).map(([legacy, target]) => ({
    params: { legacy },
    props: { target },
  }));
};

export const GET: APIRoute = ({ props, site }) => {
  const targetPath = (props as { target: string }).target;
  const href = withBase(targetPath);
  const canonical = new URL(href, site ?? 'https://jablonski-optic.de').toString();

  const html = `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Weiterleitung…</title>
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${canonical}" />
    <meta http-equiv="refresh" content="0; url=${href}" />
  </head>
  <body style="font-family: system-ui, -apple-system, sans-serif; padding: 2rem; color: #1e2936; background: #faf8f4;">
    <p>Diese Seite wurde verschoben. Sie werden automatisch weitergeleitet zu <a href="${href}" style="color: #0c3a5f;">${href}</a>.</p>
  </body>
</html>
`;

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
    },
  });
};
