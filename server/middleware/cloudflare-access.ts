import { createRemoteJWKSet, jwtVerify } from 'jose';
import {
  createError,
  defineEventHandler,
  getCookie,
  getHeader,
  getRequestURL,
  sendRedirect,
  type H3Event,
} from 'h3';

let cachedJwksUrl = '';
let cachedJwks: ReturnType<typeof createRemoteJWKSet> | undefined;

function matchesHostPattern(host: string, pattern: string): boolean {
  if (!pattern) {
    return false;
  }

  if (pattern.startsWith('*.')) {
    const suffix = pattern.slice(1);
    return host.endsWith(suffix) && host.length > suffix.length;
  }

  return host === pattern;
}

function getAccessIssuer(jwksUrl: string): string {
  return jwksUrl.replace(/\/cdn-cgi\/access\/certs\/?$/, '');
}

function parseHostList(rawValue: string): string[] {
  return rawValue
    .split(',')
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
}

function normalizeHost(hostHeader: string): string {
  return hostHeader.split(',')[0].trim().toLowerCase().replace(/:\d+$/, '');
}

function isLocalDevelopmentHost(host: string): boolean {
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.endsWith('.localhost') ||
    host.endsWith('.127.0.0.1')
  );
}

function getAccessToken(event: H3Event): string | undefined {
  const headerToken = getHeader(event, 'cf-access-jwt-assertion');
  if (headerToken && headerToken.trim().length > 0) {
    return headerToken.trim();
  }

  const cookieToken = getCookie(event, 'CF_Authorization');
  if (cookieToken && cookieToken.trim().length > 0) {
    return cookieToken.trim();
  }

  return undefined;
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const allowedHosts = parseHostList(String(config.allowedHosts || ''));
  const protectedHosts = parseHostList(String(config.cloudflareAccessProtectedHosts || ''));
  const requestHost = normalizeHost(
    String(getHeader(event, 'x-forwarded-host') || getHeader(event, 'host') || '')
  );
  const requestUrlHost = normalizeHost(getRequestURL(event).host || '');

  // Skip redirect and access check for localhost during development
  if (isLocalDevelopmentHost(requestHost) || isLocalDevelopmentHost(requestUrlHost)) {
    return;
  }

  const hostIsAllowed = allowedHosts.some((pattern) => matchesHostPattern(requestHost, pattern));
  if (allowedHosts.length > 0 && requestHost && !hostIsAllowed) {
    const url = getRequestURL(event);
    const canonicalHost =
      allowedHosts.find((pattern) => !pattern.startsWith('*.')) ?? allowedHosts[0];
    const redirectTarget = `${url.protocol}//${canonicalHost}${url.pathname}${url.search}`;
    return sendRedirect(event, redirectTarget, 308);
  }

  const shouldEnforceAccess =
    String(config.cloudflareAccessEnforce || '')
      .trim()
      .toLowerCase() === 'true';
  const requiresAccess = protectedHosts.some((pattern) => matchesHostPattern(requestHost, pattern));
  if (!shouldEnforceAccess || !requiresAccess) {
    return;
  }

  const audience = String(config.cloudflareAccessAud || '').trim();
  const jwksUrl = String(config.cloudflareAccessJwksUrl || '').trim();

  // Access verification is enabled only when both values are configured.
  if (!audience || !jwksUrl) {
    return;
  }

  const accessToken = getAccessToken(event);
  if (!accessToken) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Missing Cloudflare Access token',
    });
  }

  const issuer = getAccessIssuer(jwksUrl);
  if (!issuer.startsWith('https://')) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Invalid Cloudflare Access JWKs URL configuration',
    });
  }

  if (!cachedJwks || cachedJwksUrl !== jwksUrl) {
    cachedJwks = createRemoteJWKSet(new URL(jwksUrl));
    cachedJwksUrl = jwksUrl;
  }

  try {
    await jwtVerify(accessToken, cachedJwks, {
      audience,
      issuer,
    });
  } catch {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid Cloudflare Access token',
    });
  }
});
