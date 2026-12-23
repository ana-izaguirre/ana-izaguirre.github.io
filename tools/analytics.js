// Cloudflare Web Analytics, the only third-party script allowed (docs/specs/028).
// Kept in the generator, away from js/, so the site's own code never depends on it.

/**
 * The site token from the Cloudflare dashboard. It is public: every visitor can
 * read it in the page. Empty means no analytics at all, not a broken script.
 */
export const TOKEN = '';

/**
 * The official manual snippet, or nothing without a token. As a module it is
 * deferred, so it cannot delay the page. `spa: false`: following a #section is
 * not a new visit. No `integrity`: Cloudflare does not pin this file's version.
 */
export function beacon(token) {
  if (!token) return '';
  if (!/^[0-9a-f]{32}$/.test(token)) throw new Error('The Cloudflare Web Analytics token must be 32 hexadecimal characters.');
  return `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token, spa: false })}'></script>\n`;
}
