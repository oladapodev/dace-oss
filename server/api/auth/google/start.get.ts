import { defineEventHandler, getRequestURL, sendRedirect, setCookie } from 'h3';
import { buildGoogleAuthUrl } from '../../../utils/google-auth';

const GOOGLE_STATE_COOKIE = 'dace_google_state';

export default defineEventHandler((event) => {
  const state = crypto.randomUUID();
  setCookie(event, GOOGLE_STATE_COOKIE, state, {
    httpOnly: true,
    sameSite: 'lax',
    secure: getRequestURL(event).protocol === 'https:',
    path: '/',
    maxAge: 60 * 10,
  });

  return sendRedirect(event, buildGoogleAuthUrl(event, state), 302);
});
