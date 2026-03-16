import { defineEventHandler } from 'h3';
import { clearControlPlaneSession } from '../../utils/control-plane-session';

export default defineEventHandler(async (event) => {
  await clearControlPlaneSession(event);
  return { ok: true };
});
