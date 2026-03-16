import { getHeader, getRequestURL } from 'h3';
import type { H3Event } from 'h3';

function splitHostList(rawValue: string): string[] {
  return rawValue
    .split(',')
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
}

export function normalizeHost(hostHeader: string): string {
  return hostHeader.split(',')[0].trim().toLowerCase().replace(/:\d+$/, '');
}

export function resolveRequestHost(event: H3Event): string {
  return normalizeHost(
    String(getHeader(event, 'x-forwarded-host') || getHeader(event, 'host') || '')
  );
}

export function matchesHostPattern(host: string, pattern: string): boolean {
  if (!host || !pattern) {
    return false;
  }

  if (pattern.startsWith('*.')) {
    const suffix = pattern.slice(1);
    return host.endsWith(suffix) && host.length > suffix.length;
  }

  return host === pattern;
}

export function getControlPlaneHosts(event: H3Event): string[] {
  const config = useRuntimeConfig(event);
  return splitHostList(String(config.controlPlaneHosts || ''));
}

export function isControlPlaneHost(event: H3Event, host: string): boolean {
  // Always treat localhost as control plane in development if no other host matches
  if (host === 'localhost' || host === '127.0.0.1') {
    return true;
  }
  return getControlPlaneHosts(event).some((pattern) => matchesHostPattern(host, pattern));
}

export function getPrimaryControlPlaneHost(event: H3Event): string {
  const exactMatch = getControlPlaneHosts(event).find((pattern) => !pattern.startsWith('*.'));
  return exactMatch ?? 'dace.lol';
}

export function getTenantBaseDomain(event: H3Event): string {
  const requestHost = resolveRequestHost(event);
  if (
    requestHost === 'localhost' ||
    requestHost === '127.0.0.1' ||
    requestHost.endsWith('.localhost') ||
    requestHost.endsWith('.127.0.0.1')
  ) {
    return requestHost.includes('127.0.0.1') ? '127.0.0.1' : 'localhost';
  }

  const config = useRuntimeConfig(event);
  return String(config.tenantBaseDomain || 'dace.lol')
    .trim()
    .toLowerCase();
}

export function extractTenantSubdomain(event: H3Event, host: string): string | null {
  const baseDomain = getTenantBaseDomain(event);
  if (!host || host === baseDomain || !host.endsWith(`.${baseDomain}`)) {
    return null;
  }

  const suffix = `.${baseDomain}`;
  const subdomain = host.slice(0, -suffix.length);
  if (!subdomain || subdomain.includes('.')) {
    return null;
  }

  return subdomain;
}

export function buildTenantUrl(event: H3Event, subdomain: string): string {
  const url = getRequestURL(event);
  const protocol = url.protocol;
  const baseDomain = getTenantBaseDomain(event);
  const port = url.port ? `:${url.port}` : '';
  return `${protocol}//${subdomain}.${baseDomain}${port}`;
}
