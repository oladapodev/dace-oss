import { defineEventHandler, readBody } from 'h3';
import { provisionTenant } from '../../utils/control-plane';
import { requireControlPlaneSession } from '../../utils/control-plane-session';

type ProvisionRequestBody = {
  subdomain?: string;
  firstName?: string;
  firstPin?: string;
  secondName?: string;
  secondPin?: string;
};

export default defineEventHandler(async (event) => {
  const session = await requireControlPlaneSession(event);
  const body = await readBody<ProvisionRequestBody>(event);

  const result = await provisionTenant(event, {
    ownerEmail: session.email,
    ownerSubject: session.subject,
    ownerIdToken: session.idToken,
    subdomain: body.subdomain ?? '',
    firstName: body.firstName ?? '',
    firstPin: body.firstPin ?? '',
    secondName: body.secondName ?? '',
    secondPin: body.secondPin ?? '',
  });

  return {
    ok: true,
    ...result,
  };
});
