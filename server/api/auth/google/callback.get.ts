import {
  createError,
  deleteCookie,
  defineEventHandler,
  getCookie,
  getQuery,
  getRequestURL,
  sendRedirect,
} from 'h3';
import { createControlPlaneSession } from '../../../utils/control-plane-session';
import { exchangeGoogleCode } from '../../../utils/google-auth';
import { getPrimaryControlPlaneHost, isControlPlaneHost, resolveRequestHost } from '../../../utils/host';

const GOOGLE_STATE_COOKIE = 'dace_google_state';

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const code = typeof query.code === 'string' ? query.code : '';
  const state = typeof query.state === 'string' ? query.state : '';
  const expectedState = getCookie(event, GOOGLE_STATE_COOKIE) || '';

  if (!code || !state || !expectedState || state !== expectedState) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Google sign-in state validation failed.',
    });
  }

  deleteCookie(event, GOOGLE_STATE_COOKIE, { path: '/' });

  const identity = await exchangeGoogleCode(event, code);
  await createControlPlaneSession(event, {
    email: identity.email,
    name: identity.name,
    picture: identity.picture,
    subject: identity.subject,
    idToken: identity.idToken,
    expiresAt: identity.expiresAt,
  });

  const url = getRequestURL(event);
  const requestHost = resolveRequestHost(event);
  const redirectHost = isControlPlaneHost(event, requestHost) ? url.host : getPrimaryControlPlaneHost(event);
  return sendRedirect(event, `${url.protocol}//${redirectHost}/`, 302);
});
