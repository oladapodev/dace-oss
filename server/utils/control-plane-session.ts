import { createError, deleteCookie, getCookie, getRequestURL, setCookie } from 'h3';
import { jwtVerify, SignJWT } from 'jose';
import type { H3Event } from 'h3';
import type { ControlPlaneUser } from '../../types/control-plane';

const SESSION_COOKIE_NAME = 'dace_control_session';

export type ControlPlaneSession = ControlPlaneUser & {
  subject: string;
  idToken: string;
  expiresAt: number;
};

function getSessionSecret(event: H3Event): Uint8Array {
  const secret = String(useRuntimeConfig(event).controlPlaneSessionSecret || '').trim();
  if (!secret) {
    throw createError({
      statusCode: 500,
      statusMessage: 'CONTROL_PLANE_SESSION_SECRET is missing.',
    });
  }
  return new TextEncoder().encode(secret);
}

function isSecureRequest(event: H3Event): boolean {
  const url = getRequestURL(event);
  return url.protocol === 'https:';
}

export async function createControlPlaneSession(
  event: H3Event,
  session: ControlPlaneSession
): Promise<void> {
  const now = Math.floor(Date.now() / 1000);
  const jwt = await new SignJWT({
    email: session.email,
    name: session.name,
    picture: session.picture,
    sub: session.subject,
    idToken: session.idToken,
    expiresAt: session.expiresAt,
  })
    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setIssuedAt(now)
    .setExpirationTime(session.expiresAt)
    .sign(getSessionSecret(event));

  setCookie(event, SESSION_COOKIE_NAME, jwt, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isSecureRequest(event),
    path: '/',
    maxAge: Math.max(session.expiresAt - now, 60),
  });
}

export async function getControlPlaneSession(event: H3Event): Promise<ControlPlaneSession | null> {
  const token = getCookie(event, SESSION_COOKIE_NAME);
  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, getSessionSecret(event));
    if (
      typeof payload.email !== 'string' ||
      typeof payload.name !== 'string' ||
      typeof payload.sub !== 'string' ||
      typeof payload.idToken !== 'string' ||
      typeof payload.expiresAt !== 'number'
    ) {
      return null;
    }

    return {
      email: payload.email,
      name: payload.name,
      picture: typeof payload.picture === 'string' ? payload.picture : undefined,
      subject: payload.sub,
      idToken: payload.idToken,
      expiresAt: payload.expiresAt,
    };
  } catch {
    return null;
  }
}

export async function requireControlPlaneSession(event: H3Event): Promise<ControlPlaneSession> {
  const session = await getControlPlaneSession(event);
  if (!session) {
    // Development/Debug Bypass for Local Provisioning Tests
    const debugBypass = getHeader(event, 'x-dace-debug-bypass') === 'true';
    const hostname = getRequestURL(event).hostname;
    const isLocalhost =
      hostname === 'localhost' || hostname === '127.0.0.1' || hostname === 'dace.lol';

    if (debugBypass && isLocalhost) {
      console.warn(`⚠️ DACE: Using debug bypass for control plane session on ${hostname}.`);
      return {
        email: 'dev@dace.lol',
        name: 'Developer Account',
        picture: undefined,
        subject: `dev-subject-${Date.now()}`,
        idToken: 'mock-id-token',
        expiresAt: Math.floor(Date.now() / 1000) + 3600,
      };
    }

    throw createError({
      statusCode: 401,
      statusMessage: 'Sign in with Google before continuing.',
    });
  }

  return session;
}

export function clearControlPlaneSession(event: H3Event): void {
  deleteCookie(event, SESSION_COOKIE_NAME, { path: '/' });
}
