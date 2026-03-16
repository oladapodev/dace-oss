import { defineEventHandler } from 'h3';
import type { AppContextPayload } from '../../types/control-plane';
import { findTenantBySubdomain } from '../utils/control-plane';
import { extractTenantSubdomain, getPrimaryControlPlaneHost, getRequestHost, isControlPlaneHost } from '../utils/host';

export default defineEventHandler(async (event): Promise<AppContextPayload> => {
  const host = getRequestHost(event);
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

  return {
    mode: 'tenant',
    tenant,
  };
});
