import { defineEventHandler, getRequestURL, setResponseHeader } from 'h3';
import type { H3Event } from 'h3';

function unique(values: string[]): string[] {
  return [...new Set(values.filter(Boolean))];
}

function buildContentSecurityPolicy(event: H3Event): string {
  const url = getRequestURL(event);
  const isLocalDev =
    url.hostname === 'localhost' ||
    url.hostname === '127.0.0.1' ||
    url.hostname.endsWith('.localhost') ||
    url.hostname.endsWith('.127.0.0.1');

  // The generated client bundle and the current SpacetimeDB runtime still rely on
  // Function(...) in production, so unsafe-eval is required until that dependency changes.
  const scriptSrc = ["'self'", "'unsafe-inline'", "'unsafe-eval'"];
  scriptSrc.push('https://static.cloudflareinsights.com');

  const connectSrc = ["'self'", 'https:', 'wss:', 'https://cloudflareinsights.com'];
  if (isLocalDev) {
    connectSrc.push('http:', 'ws:');
  }

  const directives = {
    'default-src': ["'self'"],
    'base-uri': ["'self'"],
    'object-src': ["'none'"],
    'frame-ancestors': ["'none'"],
    'form-action': unique(["'self'", 'https://accounts.google.com']),
    'script-src': unique(scriptSrc),
    'style-src': unique(["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com']),
    'font-src': unique(["'self'", 'data:', 'https://fonts.gstatic.com']),
    'img-src': unique(["'self'", 'data:', 'blob:', 'https:']),
    'media-src': unique(["'self'", 'blob:', 'https:']),
    'connect-src': unique(connectSrc),
    'frame-src': unique(['https://accounts.google.com']),
  };

  return Object.entries(directives)
    .map(([name, values]) => `${name} ${values.join(' ')}`)
    .join('; ');
}

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Content-Security-Policy', buildContentSecurityPolicy(event));
  setResponseHeader(event, 'Referrer-Policy', 'strict-origin-when-cross-origin');
  setResponseHeader(event, 'X-Content-Type-Options', 'nosniff');
  setResponseHeader(event, 'X-Frame-Options', 'DENY');
  setResponseHeader(event, 'Permissions-Policy', 'camera=(self), microphone=(self), geolocation=()');
  setResponseHeader(event, 'Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

  if (getRequestURL(event).protocol === 'https:') {
    setResponseHeader(event, 'Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
});
