import { defineEventHandler, setResponseHeader } from 'h3';
import type { AppContextPayload } from '../../types/control-plane';
import { findTenantBySubdomain } from '../utils/control-plane';
import {
  extractTenantSubdomain,
  getPrimaryControlPlaneHost,
  resolveRequestHost,
  isControlPlaneHost,
} from '../utils/host';
import { getChatSession } from '../utils/chat-session';

export default defineEventHandler(async (event): Promise<AppContextPayload> => {
  setResponseHeader(event, 'Cache-Control', 'no-store, private');
  setResponseHeader(event, 'Pragma', 'no-cache');

  const host = resolveRequestHost(event);
  if (isControlPlaneHost(event, host)) {
    return {
      mode: 'control',
      controlPlaneHost: getPrimaryControlPlaneHost(event),
    };
  }

  const subdomain = extractTenantSubdomain(event, host);
  if (!subdomain) {
    return {
      mode: 'unknown',
      host,
    };
  }

  const tenant = await findTenantBySubdomain(event, subdomain);
  if (!tenant) {
    return {
      mode: 'unknown',
      host,
    };
  }

  const session = await getChatSession(event);
  const spacetimeToken = session?.databaseName === tenant.databaseName ? session.token : undefined;

  return {
    mode: 'tenant',
    tenant,
    spacetimeToken,
  };
});
