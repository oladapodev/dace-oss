import { createError, defineEventHandler, getHeader, getRequestURL, readBody } from 'h3';
import type { H3Event } from 'h3';
import { createChatSession } from '../../utils/chat-session';
import { findTenantBySubdomain } from '../../utils/control-plane';
import { extractTenantSubdomain, isControlPlaneHost, resolveRequestHost } from '../../utils/host';

type ChatSessionRequestBody = {
  token?: unknown;
  databaseName?: unknown;
};

function assertSameOriginRequest(event: H3Event) {
  const requestOrigin = getRequestURL(event).origin;
  const origin = getHeader(event, 'origin');
  const referer = getHeader(event, 'referer');

  if (origin) {
    if (origin !== requestOrigin) {
      throw createError({
        statusCode: 403,
        statusMessage: 'Cross-origin chat session writes are not allowed.',
      });
    }
    return;
  }

  if (referer) {
    try {
      if (new URL(referer).origin !== requestOrigin) {
        throw new Error('mismatch');
      }
      return;
    } catch {
      throw createError({
        statusCode: 403,
        statusMessage: 'Cross-origin chat session writes are not allowed.',
      });
    }
  }

  throw createError({
    statusCode: 403,
    statusMessage: 'Missing request origin for chat session write.',
  });
}

export default defineEventHandler(async (event) => {
  assertSameOriginRequest(event);

  const body = await readBody<ChatSessionRequestBody>(event);
  const token = typeof body?.token === 'string' ? body.token.trim() : '';
  const databaseName = typeof body?.databaseName === 'string' ? body.databaseName.trim() : '';

  if (!token || !databaseName) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing token or database name',
    });
  }

  const requestHost = resolveRequestHost(event);
  if (isControlPlaneHost(event, requestHost)) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Control plane hosts cannot persist tenant chat sessions.',
    });
  }

  const subdomain = extractTenantSubdomain(event, requestHost);
  if (!subdomain) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Tenant host is required before persisting a chat session.',
    });
  }

  const tenant = await findTenantBySubdomain(event, subdomain);
  if (!tenant || tenant.databaseName !== databaseName) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Chat session database does not match this tenant host.',
    });
  }

  await createChatSession(event, { token, databaseName });

  return { success: true };
});
