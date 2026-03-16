import { createError, defineEventHandler, getRequestURL, sendRedirect, setCookie } from 'h3';
import { createControlPlaneSession } from '../../../utils/control-plane-session';
import { buildGoogleAuthUrl } from '../../../utils/google-auth';

const GOOGLE_STATE_COOKIE = 'dace_google_state';

export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event);
  const localMockProvisioningEnabled =
    String(config.localMockProvisioning || '')
      .trim()
      .toLowerCase() === 'true';
  const hostname = getRequestURL(event).hostname.toLowerCase();
  const isLocalHost =
    hostname === 'localhost' || hostname === '127.0.0.1' || hostname === 'dace.lol';

  if (localMockProvisioningEnabled && isLocalHost) {
    const now = Math.floor(Date.now() / 1000);
    const expiresAt = now + 60 * 60;

    return createControlPlaneSession(event, {
      email: 'dev@dace.lol',
      name: 'Developer Account',
      picture: undefined,
      subject: `dev-subject-${now}`,
      idToken: 'mock-id-token',
      expiresAt,
    }).then(() => sendRedirect(event, '/', 302));
  }

  const state = crypto.randomUUID();
  setCookie(event, GOOGLE_STATE_COOKIE, state, {
    httpOnly: true,
    sameSite: 'lax',
    secure: getRequestURL(event).protocol === 'https:',
    path: '/',
    maxAge: 60 * 10,
  });

  try {
    return sendRedirect(event, buildGoogleAuthUrl(event, state), 302);
  } catch (error) {
    if (error && typeof error === 'object' && 'statusMessage' in error) {
      throw createError({
        statusCode: 500,
        statusMessage:
          'Google auth is not configured yet. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET, or set LOCAL_MOCK_PROVISIONING=true for local development.',
      });
    }
    throw error;
  }
});
