import { createError, defineEventHandler } from 'h3';
import {
  claimLegacyTenantByOwnerEmail,
  findTenantByOwnerSubject,
} from '../../utils/control-plane';
import { requireControlPlaneSession } from '../../utils/control-plane-session';
import { buildTenantUrl } from '../../utils/host';

export default defineEventHandler(async (event) => {
  const session = await requireControlPlaneSession(event);

  const existingTenant = await findTenantByOwnerSubject(event, session.subject);
  if (existingTenant) {
    return {
      ok: true,
      tenant: existingTenant,
      tenantUrl: buildTenantUrl(event, existingTenant.subdomain),
    };
  }

  const tenant = await claimLegacyTenantByOwnerEmail(event, session.subject, session.email);
  if (!tenant) {
    throw createError({
      statusCode: 404,
      statusMessage: 'No legacy DACE instance is available to claim for this account.',
    });
  }

  return {
    ok: true,
    tenant,
    tenantUrl: buildTenantUrl(event, tenant.subdomain),
  };
});
