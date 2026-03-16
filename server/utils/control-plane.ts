import { useStorage } from 'nitropack/runtime';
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

type SpacetimeApiError = {
  ok?: boolean;
  error?: {
    code?: string;
    message?: string;
    details?: unknown;
  };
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

type LocalControlPlaneStore = {
  tenants: ControlPlaneTenantRow[];
};

function hasControlPlaneDbBinding(event: H3Event): boolean {
  const env = event.context.cloudflare?.env as { CONTROL_PLANE_DB?: D1DatabaseLike } | undefined;
  return Boolean(env?.CONTROL_PLANE_DB);
}

function canUseLocalControlPlaneStore(event: H3Event): boolean {
  if (hasControlPlaneDbBinding(event)) {
    return false;
  }

  const host = getRequestURL(event).hostname.toLowerCase();
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.endsWith('.localhost') ||
    host.endsWith('.127.0.0.1')
  );
}

function buildLocalDevelopmentDatabaseName(event: H3Event, subdomain: string): string {
  return buildDatabaseName(subdomain);
}

function getProvisionedDatabaseName(event: H3Event, subdomain: string): string {
  if (canUseLocalControlPlaneStore(event)) {
    return buildLocalDevelopmentDatabaseName(event, subdomain);
  }

  return buildDatabaseName(subdomain);
}

async function getLocalControlPlaneStorePath(): Promise<string> {
  const [{ join }, { cwd }] = await Promise.all([import('node:path'), import('node:process')]);
  return join(cwd(), '.local', 'control-plane.json');
}

async function readLocalControlPlaneStore(): Promise<LocalControlPlaneStore> {
  const [{ mkdir, readFile }, { dirname }] = await Promise.all([
    import('node:fs/promises'),
    import('node:path'),
  ]);
  const storePath = await getLocalControlPlaneStorePath();
  await mkdir(dirname(storePath), { recursive: true });

  try {
    const raw = await readFile(storePath, 'utf8');
    const parsed = JSON.parse(raw) as LocalControlPlaneStore;
    return {
      tenants: Array.isArray(parsed.tenants) ? parsed.tenants : [],
    };
  } catch {
    return { tenants: [] };
  }
}

async function writeLocalControlPlaneStore(store: LocalControlPlaneStore): Promise<void> {
  const [{ mkdir, writeFile }, { dirname }] = await Promise.all([
    import('node:fs/promises'),
    import('node:path'),
  ]);
  const storePath = await getLocalControlPlaneStorePath();
  await mkdir(dirname(storePath), { recursive: true });
  await writeFile(storePath, JSON.stringify(store, null, 2), 'utf8');
}

function normalizeLocalTenantRow(event: H3Event, tenant: ControlPlaneTenantRow): ControlPlaneTenantRow {
  const configuredDefault = String(useRuntimeConfig(event).public.defaultSpacetimeDbName || '').trim();
  const expectedDatabaseName = buildDatabaseName(tenant.subdomain);

  if (
    tenant.database_name &&
    tenant.database_name !== configuredDefault &&
    tenant.database_name !== 'dace'
  ) {
    return tenant;
  }

  return {
    ...tenant,
    database_name: expectedDatabaseName,
  };
}

async function readLocalControlPlaneStoreForEvent(event: H3Event): Promise<LocalControlPlaneStore> {
  const store = await readLocalControlPlaneStore();
  let changed = false;

  const tenants = store.tenants.map((tenant) => {
    const normalized = normalizeLocalTenantRow(event, tenant);
    if (normalized.database_name !== tenant.database_name) {
      changed = true;
    }
    return normalized;
  });

  if (!changed) {
    return store;
  }

  const normalizedStore = { tenants };
  await writeLocalControlPlaneStore(normalizedStore);
  return normalizedStore;
}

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

  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS control_plane_sessions (
        session_id TEXT PRIMARY KEY,
        email TEXT NOT NULL,
        name TEXT NOT NULL,
        picture TEXT,
        subject TEXT NOT NULL,
        id_token TEXT NOT NULL,
        expires_at INTEGER NOT NULL,
        created_at TEXT NOT NULL
      )`
    )
    .run();

  await db
    .prepare(
      `CREATE INDEX IF NOT EXISTS idx_control_plane_sessions_subject
       ON control_plane_sessions(subject)`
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

function isLegacyOwnerSubject(value: string): boolean {
  return value.startsWith('legacy-email:');
}

function parseSpacetimeApiError(rawText: string): SpacetimeApiError | null {
  try {
    return JSON.parse(rawText) as SpacetimeApiError;
  } catch {
    return null;
  }
}

function getSpacetimeProvisioningToken(event: H3Event, fallbackToken?: string): string {
  const configured = String(useRuntimeConfig(event).spacetimeProvisioningToken || '').trim();
  if (configured) {
    return configured;
  }

  if (canUseLocalControlPlaneStore(event)) {
    const fallback = String(fallbackToken || '').trim();
    if (fallback) {
      return fallback;
    }
  }

  throw createError({
    statusCode: 500,
    statusMessage:
      'SPACETIMEDB_PROVISIONING_TOKEN is missing. Add a server-side Spacetime token before provisioning tenants.',
  });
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
  return host === 'localhost' || host === '127.0.0.1';
}

export async function findTenantByOwnerSubject(
  event: H3Event,
  ownerSubject: string
): Promise<TenantRecord | null> {
  if (canUseLocalControlPlaneStore(event)) {
    const store = await readLocalControlPlaneStoreForEvent(event);
    const row = store.tenants.find((tenant) => tenant.owner_subject === ownerSubject) ?? null;
    return mapTenantRow(row);
  }

  const db = await ensureControlPlaneSchema(event);
  const row = await findTenantRowByOwnerSubject(db, ownerSubject);

  return mapTenantRow(row);
}

export async function findLegacyTenantByOwnerEmail(
  event: H3Event,
  ownerEmail: string
): Promise<TenantRecord | null> {
  const normalizedEmail = ownerEmail.trim().toLowerCase();
  if (!normalizedEmail) {
    return null;
  }

  if (canUseLocalControlPlaneStore(event)) {
    const store = await readLocalControlPlaneStoreForEvent(event);
    const row =
      store.tenants.find(
        (tenant) =>
          tenant.owner_email === normalizedEmail && isLegacyOwnerSubject(tenant.owner_subject)
      ) ?? null;
    return mapTenantRow(row);
  }

  const db = await ensureControlPlaneSchema(event);
  const row = await db
    .prepare(
      `SELECT subdomain, database_name, status, created_at, provisioning_error, first_name, second_name, owner_subject, owner_email
       FROM control_plane_tenants
       WHERE owner_email = ?1
         AND owner_subject LIKE 'legacy-email:%'
       ORDER BY created_at ASC
       LIMIT 1`
    )
    .bind(normalizedEmail)
    .first<ControlPlaneTenantRow>();

  return mapTenantRow(row);
}

export async function claimLegacyTenantByOwnerEmail(
  event: H3Event,
  ownerSubject: string,
  ownerEmail: string
): Promise<TenantRecord | null> {
  const normalizedEmail = ownerEmail.trim().toLowerCase();
  if (!normalizedEmail) {
    return null;
  }

  if (canUseLocalControlPlaneStore(event)) {
    const store = await readLocalControlPlaneStoreForEvent(event);
    const match =
      store.tenants.find(
        (tenant) =>
          tenant.owner_email === normalizedEmail && isLegacyOwnerSubject(tenant.owner_subject)
      ) ?? null;
    if (!match) {
      return null;
    }

    store.tenants = store.tenants.map((tenant) =>
      tenant.subdomain === match.subdomain
        ? {
            ...tenant,
            owner_subject: ownerSubject,
          }
        : tenant
    );
    await writeLocalControlPlaneStore(store);

    const updated = store.tenants.find((tenant) => tenant.owner_subject === ownerSubject) ?? null;
    return mapTenantRow(updated);
  }

  const db = await ensureControlPlaneSchema(event);
  const row = await db
    .prepare(
      `SELECT subdomain, database_name, status, created_at, provisioning_error, first_name, second_name, owner_subject, owner_email
       FROM control_plane_tenants
       WHERE owner_email = ?1
         AND owner_subject LIKE 'legacy-email:%'
       ORDER BY created_at ASC
       LIMIT 1`
    )
    .bind(normalizedEmail)
    .first<ControlPlaneTenantRow>();

  if (!row) {
    return null;
  }

  await db
    .prepare(
      `UPDATE control_plane_tenants
       SET owner_subject = ?2
       WHERE subdomain = ?1
         AND owner_email = ?3
         AND owner_subject = ?4`
    )
    .bind(row.subdomain, ownerSubject, normalizedEmail, row.owner_subject)
    .run();

  const updated = await findTenantRowByOwnerSubject(db, ownerSubject);
  return mapTenantRow(updated);
}

export async function findTenantBySubdomain(
  event: H3Event,
  subdomain: string
): Promise<TenantRecord | null> {
  if (canUseLocalControlPlaneStore(event)) {
    const store = await readLocalControlPlaneStoreForEvent(event);
    const row = store.tenants.find((tenant) => tenant.subdomain === subdomain) ?? null;
    return mapTenantRow(row);
  }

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
  if (canUseLocalControlPlaneStore(event)) {
    const store = await readLocalControlPlaneStoreForEvent(event);

    if (mode === 'retry_failed') {
      store.tenants = store.tenants.map((tenant) =>
        tenant.owner_subject === input.ownerSubject
          ? {
              ...tenant,
              database_name: getProvisionedDatabaseName(event, input.subdomain),
              status: 'pending',
              provisioning_error: null,
              first_name: input.firstName,
              second_name: input.secondName,
            }
          : tenant
      );
      await writeLocalControlPlaneStore(store);
      return;
    }

    store.tenants.push({
      subdomain: input.subdomain,
      database_name: getProvisionedDatabaseName(event, input.subdomain),
      owner_subject: input.ownerSubject,
      owner_email: input.ownerEmail,
      status: 'pending',
      created_at: new Date().toISOString(),
      provisioning_error: null,
      first_name: input.firstName,
      second_name: input.secondName,
    });
    await writeLocalControlPlaneStore(store);
    return;
  }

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
  const databaseName = getProvisionedDatabaseName(event, input.subdomain);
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
  if (canUseLocalControlPlaneStore(event)) {
    const store = await readLocalControlPlaneStoreForEvent(event);
    store.tenants = store.tenants.map((tenant) =>
      tenant.subdomain === subdomain
        ? {
            ...tenant,
            status,
            provisioning_error: provisioningError ?? null,
          }
        : tenant
    );
    await writeLocalControlPlaneStore(store);
    return;
  }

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
  const existingClaimedTenant = await findTenantByOwnerSubject(event, input.ownerSubject);
  if (existingClaimedTenant) {
    if (existingClaimedTenant.status === 'failed') {
      if (existingClaimedTenant.subdomain !== input.subdomain) {
        throw createError({
          statusCode: 409,
          statusMessage: `Retry the failed setup with ${existingClaimedTenant.subdomain}.dace.lol.`,
        });
      }
      return 'retry_failed';
    }

    throw createError({
      statusCode: 409,
      statusMessage: 'This beta account already owns a DACE subdomain.',
    });
  }

  const existingLegacyTenant = await findLegacyTenantByOwnerEmail(event, input.ownerEmail);
  if (existingLegacyTenant) {
    throw createError({
      statusCode: 409,
      statusMessage: `Claim your existing DACE at ${existingLegacyTenant.subdomain}.dace.lol before creating another one.`,
    });
  }

  if (canUseLocalControlPlaneStore(event)) {
    const store = await readLocalControlPlaneStoreForEvent(event);
    const existingTenant = store.tenants.find((tenant) => tenant.owner_subject === input.ownerSubject);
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

    const sameSubdomain = store.tenants.find((tenant) => tenant.subdomain === input.subdomain);
    if (sameSubdomain) {
      throw createError({
        statusCode: 409,
        statusMessage: 'That subdomain is already taken.',
      });
    }

    return 'fresh';
  }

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
): Promise<'created' | 'already_exists'> {
  const config = useRuntimeConfig(event);
  const spacetimeHost = String(config.public.spacetimeHost || 'https://maincloud.spacetimedb.com');
  const spacetimeProvisioningToken = getSpacetimeProvisioningToken(event, ownerIdToken);
  const spacetimeModuleBundle = await useStorage('/assets').getItem(
    'server:spacetimedb:bundle.js'
  );
  if (typeof spacetimeModuleBundle !== 'string' || spacetimeModuleBundle.trim().length === 0) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Unable to load the bundled Spacetime module source.',
    });
  }

  const response = await fetch(`${spacetimeHost}/v1/database/${databaseName}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${spacetimeProvisioningToken}`,
      'Content-Type': 'application/javascript',
    },
    body: spacetimeModuleBundle,
  });

  if (!response.ok) {
    const details = await response.text();
    const parsed = parseSpacetimeApiError(details);
    if (parsed?.error?.code === 'UNIQUE_CONSTRAINT') {
      return 'already_exists';
    }

    throw createError({
      statusCode: 502,
      statusMessage:
        parsed?.error?.message || `SpacetimeDB publish failed: ${details || response.statusText}`,
    });
  }

  return 'created';
}

async function bootstrapTenantData(
  event: H3Event,
  input: ProvisionTenantInput,
  databaseName: string
): Promise<'bootstrapped' | 'already_bootstrapped'> {
  const config = useRuntimeConfig(event);
  const spacetimeHost = String(config.public.spacetimeHost || 'https://maincloud.spacetimedb.com');
  const spacetimeProvisioningToken = getSpacetimeProvisioningToken(event, input.ownerIdToken);
  const response = await fetch(`${spacetimeHost}/v1/database/${databaseName}/call/bootstrap_chat`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${spacetimeProvisioningToken}`,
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
    const parsed = parseSpacetimeApiError(details);
    if (parsed?.error?.message === 'Chat setup is already complete') {
      return 'already_bootstrapped';
    }

    throw createError({
      statusCode: 502,
      statusMessage:
        parsed?.error?.message || `SpacetimeDB bootstrap failed: ${details || response.statusText}`,
    });
  }

  return 'bootstrapped';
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
  const databaseName = getProvisionedDatabaseName(event, input.subdomain);

  if (isLocalMockProvisioningEnabled(event) || (canUseLocalControlPlaneStore(event) && !input.ownerIdToken)) {
    await updateTenantStatus(event, input.subdomain, 'active');
    return {
      tenant: {
        subdomain: input.subdomain,
        databaseName,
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
    await publishSpacetimeModule(event, databaseName, input.ownerIdToken);
    await bootstrapTenantData(event, input, databaseName);
    await updateTenantStatus(event, input.subdomain, 'active');

    return {
      tenant: {
        subdomain: input.subdomain,
        databaseName,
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
