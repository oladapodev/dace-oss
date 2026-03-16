import { defineNuxtPlugin } from '#app';

function isLocalDevHost(hostname: string): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1';
}

export default defineNuxtPlugin(async () => {
  if (!import.meta.client) {
    return;
  }

  const hostname = window.location.hostname.toLowerCase();
  const pwaEnabled = import.meta.env.VITE_ENABLE_PWA === 'true';
  if (!isLocalDevHost(hostname) || pwaEnabled) {
    return;
  }

  try {
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((registration) => registration.unregister()));
    }

    if ('caches' in window) {
      const cacheNames = await caches.keys();
      await Promise.all(cacheNames.map((cacheName) => caches.delete(cacheName)));
    }
  } catch {
    // Best-effort cleanup only.
  }
});
