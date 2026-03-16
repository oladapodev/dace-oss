import { createError, deleteCookie, getCookie, getHeader, getRequestURL, setCookie } from 'h3';
import { jwtVerify, SignJWT } from 'jose';
import type { H3Event } from 'h3';
import type { ControlPlaneUser } from '../../types/control-plane';
import { ensureControlPlaneSchema } from './control-plane';

const SESSION_COOKIE_NAME = 'dace_control_session';

type D1ResultSet<Row> = { results: Row[] };

type D1PreparedStatement = {
  bind(...values: unknown[]): D1PreparedStatement;
  first<Row>(): Promise<Row | null>;
  all<Row>(): Promise<D1ResultSet<Row>>;
  run(): Promise<unknown>;
};

type D1DatabaseLike = {
  prepare(query: string): D1PreparedStatement;
};

type ControlPlaneSessionRow = {
  session_id: string;
  email: string;
  name: string;
  picture: string | null;
  subject: string;
  id_token: string;
  expires_at: number;
};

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

function hasSessionDb(event: H3Event): boolean {
  const env = event.context.cloudflare?.env as { CONTROL_PLANE_DB?: unknown } | undefined;
  return Boolean(env?.CONTROL_PLANE_DB);
}

async function getSessionDb(event: H3Event): Promise<D1DatabaseLike> {
  return (await ensureControlPlaneSchema(event)) as D1DatabaseLike;
}

function mapSessionRow(row: ControlPlaneSessionRow | null): ControlPlaneSession | null {
  if (!row) {
    return null;
  }

  return {
    email: row.email,
    name: row.name,
    picture: row.picture ?? undefined,
    subject: row.subject,
    idToken: row.id_token,
    expiresAt: row.expires_at,
  };
}

export async function createControlPlaneSession(
  event: H3Event,
  session: ControlPlaneSession
): Promise<void> {
  const now = Math.floor(Date.now() / 1000);

  if (!hasSessionDb(event)) {
    const jwt = await new SignJWT({
      email: session.email,
      name: session.name,
      picture: session.picture,
      sub: session.subject,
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
    return;
  }

  const db = await getSessionDb(event);
  const sessionId = crypto.randomUUID();

  await db
    .prepare(`DELETE FROM control_plane_sessions WHERE subject = ?1`)
    .bind(session.subject)
    .run();

  await db
    .prepare(
      `INSERT INTO control_plane_sessions (
        session_id,
        email,
        name,
        picture,
        subject,
        id_token,
        expires_at,
        created_at
      ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)`
    )
    .bind(
      sessionId,
      session.email,
      session.name,
      session.picture ?? null,
      session.subject,
      session.idToken,
      session.expiresAt,
      new Date().toISOString()
    )
    .run();

  setCookie(event, SESSION_COOKIE_NAME, sessionId, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isSecureRequest(event),
    path: '/',
    maxAge: Math.max(session.expiresAt - now, 60),
  });
}

export async function getControlPlaneSession(event: H3Event): Promise<ControlPlaneSession | null> {
  const sessionId = getCookie(event, SESSION_COOKIE_NAME);
  if (!sessionId) {
    return null;
  }

  if (!hasSessionDb(event)) {
    try {
      const { payload } = await jwtVerify(sessionId, getSessionSecret(event));
      if (
        typeof payload.email !== 'string' ||
        typeof payload.name !== 'string' ||
        typeof payload.sub !== 'string' ||
        typeof payload.expiresAt !== 'number'
      ) {
        return null;
      }

      return {
        email: payload.email,
        name: payload.name,
        picture: typeof payload.picture === 'string' ? payload.picture : undefined,
        subject: payload.sub,
        idToken: '',
        expiresAt: payload.expiresAt,
      };
    } catch {
      return null;
    }
  }

  try {
    const db = await getSessionDb(event);
    const row = await db
      .prepare(
        `SELECT session_id, email, name, picture, subject, id_token, expires_at
         FROM control_plane_sessions
         WHERE session_id = ?1`
      )
      .bind(sessionId)
      .first<ControlPlaneSessionRow>();

    const session = mapSessionRow(row);
    if (!session) {
      return null;
    }

    const now = Math.floor(Date.now() / 1000);
    if (session.expiresAt <= now) {
      await db
        .prepare(`DELETE FROM control_plane_sessions WHERE session_id = ?1`)
        .bind(sessionId)
        .run();
      return null;
    }

    return session;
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
    const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1';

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

export async function clearControlPlaneSession(event: H3Event): Promise<void> {
  const sessionId = getCookie(event, SESSION_COOKIE_NAME);
  if (sessionId && hasSessionDb(event)) {
    try {
      const db = await getSessionDb(event);
      await db
        .prepare(`DELETE FROM control_plane_sessions WHERE session_id = ?1`)
        .bind(sessionId)
        .run();
    } catch {
      // Best-effort cleanup only.
    }
  }

  deleteCookie(event, SESSION_COOKIE_NAME, { path: '/' });
}
