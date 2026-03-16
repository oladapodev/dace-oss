import { defineEventHandler, setResponseHeader } from 'h3';
import { findLegacyTenantByOwnerEmail, findTenantByOwnerSubject } from '../../utils/control-plane';
import { getControlPlaneSession } from '../../utils/control-plane-session';
import { buildTenantUrl } from '../../utils/host';

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'no-store, private');
  setResponseHeader(event, 'Pragma', 'no-cache');

  const session = await getControlPlaneSession(event);
  if (!session) {
    return {
      authenticated: false,
      legacyTenant: null,
      legacyTenantUrl: null,
      loginPath: '/api/auth/google/start',
      tenant: null,
      tenantUrl: null,
      user: null,
    };
  }

  const tenant = await findTenantByOwnerSubject(event, session.subject);
  const legacyTenant = tenant ? null : await findLegacyTenantByOwnerEmail(event, session.email);
  return {
    authenticated: true,
    legacyTenant,
    legacyTenantUrl: legacyTenant ? buildTenantUrl(event, legacyTenant.subdomain) : null,
    loginPath: '/api/auth/google/start',
    tenant,
    tenantUrl: tenant ? buildTenantUrl(event, tenant.subdomain) : null,
    user: {
      email: session.email,
      name: session.name,
      picture: session.picture,
    },
  };
});
