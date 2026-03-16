import { createError, getRequestURL } from 'h3';
import type { H3Event } from 'h3';
import type { TenantRecord, TenantStatus } from '../../types/control-plane';
import { buildTenantUrl } from './host';

type D1ResultSet<Row> = { results: Row[] };

type D1PreparedStatement = {
  bind(...values: unknown[]): D1PreparedStatement;
  first<Row>(): Promise<Row | null>;
  all<Row>(): Promise<D1ResultSet<Row>>;
  run(): Promise<unknown>;
};

type D1DatabaseLike = {
  prepare(query: string): D1PreparedStatement;
};

type ControlPlaneTenantRow = {
  subdomain: string;
  database_name: string;
  status: TenantStatus;
  created_at: string;
  provisioning_error: string | null;
  first_name: string | null;
  second_name: string | null;
  owner_subject: string;
  owner_email: string;
};

export type ProvisionTenantInput = {
  ownerEmail: string;
  ownerSubject: string;
  ownerIdToken: string;
  subdomain: string;
  firstName: string;
  firstPin: string;
  secondName: string;
  secondPin: string;
};

function getDbBinding(event: H3Event): D1DatabaseLike {
  const env = event.context.cloudflare?.env as { CONTROL_PLANE_DB?: D1DatabaseLike } | undefined;
  if (!env?.CONTROL_PLANE_DB) {
    throw createError({
      statusCode: 500,
      statusMessage:
        'CONTROL_PLANE_DB binding is missing. Add a D1 binding before using the control plane.',
    });
  }

  return env.CONTROL_PLANE_DB;
}

export async function ensureControlPlaneSchema(event: H3Event): Promise<D1DatabaseLike> {
  const db = getDbBinding(event);
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS control_plane_tenants (
        subdomain TEXT PRIMARY KEY,
        database_name TEXT NOT NULL UNIQUE,
        owner_subject TEXT NOT NULL UNIQUE,
        owner_email TEXT NOT NULL,
        status TEXT NOT NULL,
        created_at TEXT NOT NULL,
        provisioning_error TEXT,
        first_name TEXT,
        second_name TEXT
      )`
    )
    .run();

  await db
    .prepare(
      `CREATE INDEX IF NOT EXISTS idx_control_plane_tenants_owner_email
       ON control_plane_tenants(owner_email)`
    )
    .run();

  return db;
}

function mapTenantRow(row: ControlPlaneTenantRow | null): TenantRecord | null {
  if (!row) {
    return null;
  }

  return {
    subdomain: row.subdomain,
    databaseName: row.database_name,
    status: row.status,
    createdAt: row.created_at,
    provisioningError: row.provisioning_error,
    firstName: row.first_name,
    secondName: row.second_name,
  };
}

function normalizeName(value: string, label: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    throw createError({
      statusCode: 400,
      statusMessage: `${label} is required.`,
    });
  }
  return trimmed;
}

function normalizePin(value: string, label: string): string {
  const trimmed = value.trim();
  if (!/^\d{4}$/.test(trimmed)) {
    throw createError({
      statusCode: 400,
      statusMessage: `${label} must be exactly 4 digits.`,
    });
  }
  return trimmed;
}

export function normalizeSubdomain(value: string): string {
  const normalized = value.trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalized)) {
    throw createError({
      statusCode: 400,
      statusMessage:
        'Subdomain can only contain lowercase letters, numbers, and single hyphens between words.',
    });
  }
  if (normalized.length < 3 || normalized.length > 40) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Subdomain must be between 3 and 40 characters.',
    });
  }
  return normalized;
}

function buildDatabaseName(subdomain: string): string {
  return `dace-${subdomain}`;
}

function isLocalMockProvisioningEnabled(event: H3Event): boolean {
  const config = useRuntimeConfig(event);
  const enabled =
    String(config.localMockProvisioning || '')
      .trim()
      .toLowerCase() === 'true';
  if (!enabled) {
    return false;
  }

  const host = getRequestURL(event).hostname.toLowerCase();
  return host === 'localhost' || host === '127.0.0.1' || host === 'dace.lol';
}

export async function findTenantByOwnerSubject(
  event: H3Event,
  ownerSubject: string
): Promise<TenantRecord | null> {
  const db = await ensureControlPlaneSchema(event);
  const row = await findTenantRowByOwnerSubject(db, ownerSubject);

  return mapTenantRow(row);
}

export async function findTenantBySubdomain(
  event: H3Event,
  subdomain: string
): Promise<TenantRecord | null> {
  const db = await ensureControlPlaneSchema(event);
  const row = await db
    .prepare(
      `SELECT subdomain, database_name, status, created_at, provisioning_error, first_name, second_name, owner_subject, owner_email
       FROM control_plane_tenants
       WHERE subdomain = ?1`
    )
    .bind(subdomain)
    .first<ControlPlaneTenantRow>();

  return mapTenantRow(row);
}

async function findTenantRowByOwnerSubject(
  db: D1DatabaseLike,
  ownerSubject: string
): Promise<ControlPlaneTenantRow | null> {
  return db
    .prepare(
      `SELECT subdomain, database_name, status, created_at, provisioning_error, first_name, second_name, owner_subject, owner_email
       FROM control_plane_tenants
       WHERE owner_subject = ?1`
    )
    .bind(ownerSubject)
    .first<ControlPlaneTenantRow>();
}

type ProvisioningMode = 'fresh' | 'retry_failed';

async function upsertPendingTenant(
  event: H3Event,
  input: ProvisionTenantInput,
  mode: ProvisioningMode
): Promise<void> {
  const db = await ensureControlPlaneSchema(event);

  if (mode === 'retry_failed') {
    await db
      .prepare(
        `UPDATE control_plane_tenants
         SET status = 'pending',
             provisioning_error = NULL,
             first_name = ?2,
             second_name = ?3
         WHERE owner_subject = ?1`
      )
      .bind(input.ownerSubject, input.firstName, input.secondName)
      .run();
    return;
  }

  const createdAt = new Date().toISOString();
  const databaseName = buildDatabaseName(input.subdomain);
  await db
    .prepare(
      `INSERT INTO control_plane_tenants (
         subdomain,
         database_name,
         owner_subject,
         owner_email,
         status,
         created_at,
         provisioning_error,
         first_name,
         second_name
       ) VALUES (?1, ?2, ?3, ?4, 'pending', ?5, NULL, ?6, ?7)`
    )
    .bind(
      input.subdomain,
      databaseName,
      input.ownerSubject,
      input.ownerEmail,
      createdAt,
      input.firstName,
      input.secondName
    )
    .run();
}

async function updateTenantStatus(
  event: H3Event,
  subdomain: string,
  status: TenantStatus,
  provisioningError?: string
): Promise<void> {
  const db = await ensureControlPlaneSchema(event);
  await db
    .prepare(
      `UPDATE control_plane_tenants
       SET status = ?2, provisioning_error = ?3
       WHERE subdomain = ?1`
    )
    .bind(subdomain, status, provisioningError ?? null)
    .run();
}

async function assertProvisioningAllowed(
  event: H3Event,
  input: ProvisionTenantInput
): Promise<ProvisioningMode> {
  const db = await ensureControlPlaneSchema(event);
  const existingTenant = await findTenantRowByOwnerSubject(db, input.ownerSubject);
  if (existingTenant) {
    if (existingTenant.status === 'failed') {
      if (existingTenant.subdomain !== input.subdomain) {
        throw createError({
          statusCode: 409,
          statusMessage: `Retry the failed setup with ${existingTenant.subdomain}.dace.lol.`,
        });
      }
      return 'retry_failed';
    }

    throw createError({
      statusCode: 409,
      statusMessage: 'This beta account already owns a DACE subdomain.',
    });
  }

  const sameSubdomain = await findTenantBySubdomain(event, input.subdomain);
  if (sameSubdomain) {
    throw createError({
      statusCode: 409,
      statusMessage: 'That subdomain is already taken.',
    });
  }

  return 'fresh';
}

async function publishSpacetimeModule(
  event: H3Event,
  databaseName: string,
  ownerIdToken: string
): Promise<void> {
  const config = useRuntimeConfig(event);
  const spacetimeHost = String(config.public.spacetimeHost || 'https://maincloud.spacetimedb.com');
  const bundleUrl = new URL('/__spacetimedb/bundle.js', getRequestURL(event));
  const bundleResponse = await fetch(bundleUrl);

  if (!bundleResponse.ok) {
    throw createError({
      statusCode: 500,
      statusMessage: `Unable to load the Spacetime module bundle from ${bundleUrl.pathname}.`,
    });
  }

  const moduleBundle = await bundleResponse.text();
  const response = await fetch(`${spacetimeHost}/v1/database/${databaseName}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${ownerIdToken}`,
      'Content-Type': 'application/javascript',
    },
    body: moduleBundle,
  });

  if (!response.ok) {
    const details = await response.text();
    throw createError({
      statusCode: 502,
      statusMessage: `SpacetimeDB publish failed: ${details || response.statusText}`,
    });
  }
}

async function bootstrapTenantData(event: H3Event, input: ProvisionTenantInput): Promise<void> {
  const config = useRuntimeConfig(event);
  const spacetimeHost = String(config.public.spacetimeHost || 'https://maincloud.spacetimedb.com');
  const databaseName = buildDatabaseName(input.subdomain);
  const response = await fetch(`${spacetimeHost}/v1/database/${databaseName}/call/bootstrap_chat`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${input.ownerIdToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify([
      {
        firstName: input.firstName,
        firstPin: input.firstPin,
        secondName: input.secondName,
        secondPin: input.secondPin,
      },
    ]),
  });

  if (!response.ok) {
    const details = await response.text();
    throw createError({
      statusCode: 502,
      statusMessage: `SpacetimeDB bootstrap failed: ${details || response.statusText}`,
    });
  }
}

export async function provisionTenant(event: H3Event, rawInput: ProvisionTenantInput) {
  const input: ProvisionTenantInput = {
    ownerEmail: rawInput.ownerEmail.trim().toLowerCase(),
    ownerSubject: rawInput.ownerSubject.trim(),
    ownerIdToken: rawInput.ownerIdToken.trim(),
    subdomain: normalizeSubdomain(rawInput.subdomain),
    firstName: normalizeName(rawInput.firstName, 'First chat name'),
    firstPin: normalizePin(rawInput.firstPin, 'First PIN'),
    secondName: normalizeName(rawInput.secondName, 'Second chat name'),
    secondPin: normalizePin(rawInput.secondPin, 'Second PIN'),
  };

  if (input.firstPin === input.secondPin) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Each participant needs a different PIN.',
    });
  }

  const provisioningMode = await assertProvisioningAllowed(event, input);
  await upsertPendingTenant(event, input, provisioningMode);

  // TODO(LOCAL_MOCK_PROVISIONING_REMOVE_AFTER_BETA): Remove this temporary branch
  // once local provisioning can always use real Google tokens in development.
  if (isLocalMockProvisioningEnabled(event)) {
    await updateTenantStatus(event, input.subdomain, 'active');
    return {
      tenant: {
        subdomain: input.subdomain,
        databaseName: buildDatabaseName(input.subdomain),
        status: 'active' as const,
        createdAt: new Date().toISOString(),
        provisioningError: null,
        firstName: input.firstName,
        secondName: input.secondName,
      },
      tenantUrl: buildTenantUrl(event, input.subdomain),
    };
  }

  try {
    await publishSpacetimeModule(event, buildDatabaseName(input.subdomain), input.ownerIdToken);
    await bootstrapTenantData(event, input);
    await updateTenantStatus(event, input.subdomain, 'active');

    return {
      tenant: {
        subdomain: input.subdomain,
        databaseName: buildDatabaseName(input.subdomain),
        status: 'active' as const,
        createdAt: new Date().toISOString(),
        provisioningError: null,
        firstName: input.firstName,
        secondName: input.secondName,
      },
      tenantUrl: buildTenantUrl(event, input.subdomain),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Provisioning failed.';
    await updateTenantStatus(event, input.subdomain, 'failed', message);
    throw error;
  }
}
