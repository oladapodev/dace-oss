import { createError, deleteCookie, getCookie, setCookie, getRequestURL } from 'h3';
import { jwtVerify, SignJWT } from 'jose';
import type { H3Event } from 'h3';

const AUTH_COOKIE_NAME = 'dace_chat_auth';

export type ChatSession = {
  token: string;
  databaseName: string;
};

function getAuthSecret(event: H3Event): Uint8Array {
  const secret = String(useRuntimeConfig(event).chatAuthSecret || '').trim();
  if (!secret) {
    // Falls back to control plane secret during beta if chat secret is not set
    const fallback = String(useRuntimeConfig(event).controlPlaneSessionSecret || '').trim();
    if (!fallback) {
      throw createError({
        statusCode: 500,
        statusMessage: 'CHAT_AUTH_SECRET or CONTROL_PLANE_SESSION_SECRET is missing.',
      });
    }
    return new TextEncoder().encode(fallback);
  }
  return new TextEncoder().encode(secret);
}

function isSecureRequest(event: H3Event): boolean {
  const url = getRequestURL(event);
  return url.protocol === 'https:' || url.hostname === 'localhost';
}

export async function createChatSession(event: H3Event, session: ChatSession): Promise<void> {
  const now = Math.floor(Date.now() / 1000);
  const oneYear = 60 * 60 * 24 * 365;

  const jwt = await new SignJWT({
    token: session.token,
    db: session.databaseName,
  })
    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setIssuedAt(now)
    .setExpirationTime(now + oneYear)
    .sign(getAuthSecret(event));

  setCookie(event, AUTH_COOKIE_NAME, jwt, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isSecureRequest(event),
    path: '/',
    maxAge: oneYear,
  });
}

export async function getChatSession(event: H3Event): Promise<ChatSession | null> {
  const jwt = getCookie(event, AUTH_COOKIE_NAME);
  if (!jwt) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(jwt, getAuthSecret(event));
    if (typeof payload.token !== 'string' || typeof payload.db !== 'string') {
      return null;
    }

    return {
      token: payload.token,
      databaseName: payload.db,
    };
  } catch {
    return null;
  }
}

export function clearChatSession(event: H3Event): void {
  deleteCookie(event, AUTH_COOKIE_NAME, {
    path: '/',
  });
}
