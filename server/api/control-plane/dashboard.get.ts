import { defineEventHandler } from 'h3';
import { findTenantByOwnerSubject } from '../../utils/control-plane';
import { getControlPlaneSession } from '../../utils/control-plane-session';
import { buildTenantUrl } from '../../utils/host';

export default defineEventHandler(async (event) => {
  const session = await getControlPlaneSession(event);
  if (!session) {
    return {
      authenticated: false,
      loginPath: '/api/auth/google/start',
      tenant: null,
      tenantUrl: null,
      user: null,
    };
  }

  const tenant = await findTenantByOwnerSubject(event, session.subject);
  return {
    authenticated: true,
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
