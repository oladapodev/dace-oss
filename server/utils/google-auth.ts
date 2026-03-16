import { createError, getRequestURL } from 'h3';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import type { H3Event } from 'h3';

const GOOGLE_AUTH_ENDPOINT = 'https://accounts.google.com/o/oauth2/v2/auth';
const GOOGLE_TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token';
const GOOGLE_JWKS_URL = 'https://www.googleapis.com/oauth2/v3/certs';

const googleJwks = createRemoteJWKSet(new URL(GOOGLE_JWKS_URL));

export type GoogleIdentity = {
  email: string;
  name: string;
  picture?: string;
  subject: string;
  expiresAt: number;
  idToken: string;
};

function getGoogleConfig(event: H3Event) {
  const config = useRuntimeConfig(event);
  const clientId = String(
    config.googleClientId || process.env.GOOGLE_CLIENT_ID || process.env.NUXT_GOOGLE_CLIENT_ID || ''
  ).trim();
  const clientSecret = String(
    config.googleClientSecret ||
      process.env.GOOGLE_CLIENT_SECRET ||
      process.env.NUXT_GOOGLE_CLIENT_SECRET ||
      ''
  ).trim();
  const redirectUri =
    String(
      config.googleRedirectUri ||
        process.env.GOOGLE_REDIRECT_URI ||
        process.env.NUXT_GOOGLE_REDIRECT_URI ||
        ''
    ).trim() || `${getRequestURL(event).origin}/api/auth/google/callback`;

  if (!clientId || !clientSecret) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Google auth is not configured yet.',
    });
  }

  return { clientId, clientSecret, redirectUri };
}

export function buildGoogleAuthUrl(event: H3Event, state: string): string {
  const { clientId, redirectUri } = getGoogleConfig(event);
  const url = new URL(GOOGLE_AUTH_ENDPOINT);
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('redirect_uri', redirectUri);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('scope', 'openid email profile');
  url.searchParams.set('state', state);
  url.searchParams.set('prompt', 'select_account');
  return url.toString();
}

export async function exchangeGoogleCode(event: H3Event, code: string): Promise<GoogleIdentity> {
  const { clientId, clientSecret, redirectUri } = getGoogleConfig(event);
  const response = await fetch(GOOGLE_TOKEN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw createError({
      statusCode: 502,
      statusMessage: `Google token exchange failed: ${details || response.statusText}`,
    });
  }

  const payload = (await response.json()) as {
    id_token?: string;
  };
  if (!payload.id_token) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Google token response did not include an id_token.',
    });
  }

  const { payload: claims } = await jwtVerify(payload.id_token, googleJwks, { audience: clientId });
  if (
    (claims.iss !== 'https://accounts.google.com' && claims.iss !== 'accounts.google.com') ||
    claims.email_verified !== true ||
    typeof claims.email !== 'string' ||
    typeof claims.name !== 'string' ||
    typeof claims.sub !== 'string' ||
    typeof claims.exp !== 'number'
  ) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Google sign-in returned an invalid identity payload.',
    });
  }

  return {
    email: claims.email,
    name: claims.name,
    picture: typeof claims.picture === 'string' ? claims.picture : undefined,
    subject: claims.sub,
    expiresAt: claims.exp,
    idToken: payload.id_token,
  };
}
