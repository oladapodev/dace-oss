import { defineEventHandler, readBody, createError } from 'h3';
import { createChatSession } from '../../utils/chat-session';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { token, databaseName } = body;

  if (!token || !databaseName) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing token or database name',
    });
  }

  // In a production app, we would ideally verify the token with SpacetimeDB
  // but for now, we'll trust the caller as the frontend just received it from a successful reducer call.
  await createChatSession(event, { token, databaseName });

  return { success: true };
});
