import { SignJWT } from 'jose';
import { getStreamDisplayName, getStreamUserId } from '../../utils/stream-video';

const DEFAULT_CALL_TYPE = 'default';
const DEFAULT_TTL_SECONDS = 3600;

function readSingleQuery(queryValue: unknown): string | undefined {
  if (Array.isArray(queryValue)) {
    const firstValue = queryValue[0];
    return firstValue == null ? undefined : String(firstValue);
  }
  return queryValue == null ? undefined : String(queryValue);
}

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const requestedSlot = Number(readSingleQuery(query.slot));
  const requestedName = readSingleQuery(query.name) ?? '';
  const config = useRuntimeConfig(event);

  const apiKey =
    config.streamApiKey || process.env.STREAM_API_KEY || process.env.VITE_STREAM_API_KEY;
  const apiSecret = config.streamApiSecret || process.env.STREAM_API_SECRET;
  const callType = config.streamCallType || process.env.STREAM_CALL_TYPE || DEFAULT_CALL_TYPE;
  const ttlSeconds = Number(
    config.streamTokenTtlSeconds || process.env.STREAM_TOKEN_TTL_SECONDS || DEFAULT_TTL_SECONDS
  );

  if (requestedSlot !== 1 && requestedSlot !== 2) {
    throw createError({
      statusCode: 400,
      statusMessage: 'slot must be 1 or 2',
    });
  }

  const userId = getStreamUserId(requestedSlot);
  if (!userId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Unable to resolve Stream user for slot',
    });
  }

  if (!apiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'STREAM_API_KEY is missing on the server',
    });
  }

  if (!apiSecret) {
    throw createError({
      statusCode: 500,
      statusMessage: 'STREAM_API_SECRET is missing on the server',
    });
  }

  const name = getStreamDisplayName(requestedName, requestedSlot);
  const now = Math.floor(Date.now() / 1000);
  const expiresAt = now + ttlSeconds;
  const token = await new SignJWT({
    name,
    slot: requestedSlot,
    user_id: userId,
  })
    .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
    .setIssuedAt(now)
    .setExpirationTime(expiresAt)
    .sign(new TextEncoder().encode(apiSecret));

  return {
    apiKey,
    callType,
    expiresAt,
    token,
    user: {
      custom: { slot: requestedSlot },
      id: userId,
      name,
    },
  };
});
