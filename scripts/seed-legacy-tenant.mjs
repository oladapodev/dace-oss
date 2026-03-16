#!/usr/bin/env bun

import { spawnSync } from 'node:child_process';

function getArg(flag) {
  const index = process.argv.indexOf(flag);
  if (index === -1) {
    return '';
  }
  return String(process.argv[index + 1] || '').trim();
}

function requireArg(flag, label) {
  const value = getArg(flag);
  if (!value) {
    console.error(`Missing ${label}. Pass ${flag} <value>.`);
    process.exit(1);
  }
  return value;
}

function escapeSql(value) {
  return value.replaceAll("'", "''");
}

const subdomain = requireArg('--subdomain', 'subdomain');
const databaseName = requireArg('--database-name', 'database name');
const ownerEmail = requireArg('--owner-email', 'owner email').toLowerCase();
const firstName = requireArg('--first-name', 'first chat name');
const secondName = requireArg('--second-name', 'second chat name');
const status = getArg('--status') || 'active';
const d1Name = getArg('--d1-name') || 'dace-control-plane';
const createdAt = new Date().toISOString();
const ownerSubject = `legacy-email:${ownerEmail}`;

const sql = `
INSERT INTO control_plane_tenants (
  subdomain,
  database_name,
  owner_subject,
  owner_email,
  status,
  created_at,
  provisioning_error,
  first_name,
  second_name
) VALUES (
  '${escapeSql(subdomain)}',
  '${escapeSql(databaseName)}',
  '${escapeSql(ownerSubject)}',
  '${escapeSql(ownerEmail)}',
  '${escapeSql(status)}',
  '${escapeSql(createdAt)}',
  NULL,
  '${escapeSql(firstName)}',
  '${escapeSql(secondName)}'
)
ON CONFLICT(subdomain) DO UPDATE SET
  database_name = excluded.database_name,
  owner_subject = CASE
    WHEN control_plane_tenants.owner_subject LIKE 'legacy-email:%' THEN excluded.owner_subject
    ELSE control_plane_tenants.owner_subject
  END,
  owner_email = excluded.owner_email,
  status = excluded.status,
  provisioning_error = NULL,
  first_name = excluded.first_name,
  second_name = excluded.second_name;
`.trim();

const bunxBinary = process.env.BUNX || `${process.env.HOME || ''}/.bun/bin/bunx`;
const result = spawnSync(
  bunxBinary,
  ['wrangler', 'd1', 'execute', d1Name, '--remote', '--command', sql],
  {
    stdio: 'inherit',
    shell: false,
  }
);

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}
