import { defineEventHandler } from 'h3';
import { clearChatSession } from '../../utils/chat-session';

export default defineEventHandler((event) => {
  clearChatSession(event);
  return { success: true };
});
