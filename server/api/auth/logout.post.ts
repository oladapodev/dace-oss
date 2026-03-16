import { defineEventHandler } from 'h3';
import { clearControlPlaneSession } from '../../utils/control-plane-session';

export default defineEventHandler((event) => {
  clearControlPlaneSession(event);
  return { ok: true };
});
