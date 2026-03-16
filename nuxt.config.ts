import tailwindcss from '@tailwindcss/vite';

const appName = 'DACE';
const appTagline = 'DACE: DAvid & graCE private chat and calling app.';
const siteUrl = 'https://dace.lol';
const ogImageUrl = `${siteUrl}/og-preview.jpg`;
const twitterImageUrl = `${siteUrl}/og-preview-twitter.jpg`;
const enablePwa = process.env.ENABLE_PWA === 'true';

const spacetimeHost =
  process.env.NUXT_PUBLIC_SPACETIMEDB_HOST ??
  process.env.VITE_SPACETIMEDB_HOST ??
  process.env.SPACETIMEDB_HOST ??
  'https://maincloud.spacetimedb.com';

const pwaConfig = enablePwa
  ? {
      pwa: {
        registerType: 'autoUpdate' as const,
        manifest: {
          name: appName,
          short_name: 'DACE',
          description: appTagline,
          theme_color: '#a855f7',
          background_color: '#ffffff',
          display: 'standalone' as const,
          start_url: '/',
          scope: '/',
          icons: [
            {
              src: '/favicon-192.webp',
              sizes: '192x192',
              type: 'image/webp',
              purpose: 'any',
            },
            {
              src: '/favicon-512.webp',
              sizes: '512x512',
              type: 'image/webp',
              purpose: 'any maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png,webp,woff2}'],
        },
        devOptions: {
          enabled: false,
          type: 'module' as const,
        },
      },
    }
  : {};

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  telemetry: false,
  ssr: true,
  app: {
    head: {
      title: appName,
      meta: [
        {
          name: 'viewport',
          content:
            'width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content',
        },
        { name: 'description', content: appTagline },
        { name: 'theme-color', content: '#a855f7' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: siteUrl },
        { property: 'og:site_name', content: appName },
        { property: 'og:title', content: appName },
        { property: 'og:description', content: appTagline },
        { property: 'og:image', content: ogImageUrl },
        { property: 'og:image:secure_url', content: ogImageUrl },
        { property: 'og:image:type', content: 'image/jpeg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: appName },
        { name: 'twitter:description', content: appTagline },
        { name: 'twitter:image', content: twitterImageUrl },
        { name: 'twitter:image:alt', content: appTagline },
        {
          'http-equiv': 'Content-Security-Policy',
          content: [
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.spacetimedb.com",
            `connect-src 'self' ${spacetimeHost} ${spacetimeHost.replace('https://', 'wss://')} https://*.spacetimedb.com wss://*.spacetimedb.com https://*.stream-io-video.com wss://*.stream-io-video.com https://vitals.zeit.co https://*.giphy.com`,
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
            "img-src 'self' data: https://*.giphy.com https://*.googleusercontent.com https://*.spacetimedb.com",
            "font-src 'self' https://fonts.gstatic.com",
            "frame-src 'self'",
            "object-src 'none'",
          ].join('; '),
        },
      ],
      link: [
        { rel: 'canonical', href: siteUrl },
        {
          rel: 'icon',
          type: 'image/webp',
          href: '/favicon.webp',
        },
        { rel: 'apple-touch-icon', href: '/favicon-192.webp' },
      ],
    },
  },
  runtimeConfig: {
    streamApiKey: process.env.STREAM_API_KEY ?? process.env.VITE_STREAM_API_KEY ?? '',
    streamApiSecret: process.env.STREAM_API_SECRET ?? '',
    streamCallType: process.env.STREAM_CALL_TYPE ?? 'default',
    streamTokenTtlSeconds: Number(process.env.STREAM_TOKEN_TTL_SECONDS ?? 3600),
    allowedHosts:
      process.env.ALLOWED_HOSTS ??
      process.env.NUXT_ALLOWED_HOSTS ??
      'dace.lol,*.dace.lol,dace.oladapo.workers.dev',
    controlPlaneHosts:
      process.env.CONTROL_PLANE_HOSTS ??
      process.env.NUXT_CONTROL_PLANE_HOSTS ??
      'dace.lol,dace.oladapo.workers.dev',
    tenantBaseDomain:
      process.env.TENANT_BASE_DOMAIN ?? process.env.NUXT_TENANT_BASE_DOMAIN ?? 'dace.lol',
    cloudflareAccessProtectedHosts:
      process.env.CLOUDFLARE_ACCESS_PROTECTED_HOSTS ??
      process.env.NUXT_CLOUDFLARE_ACCESS_PROTECTED_HOSTS ??
      'dace.oladapo.workers.dev',
    cloudflareAccessEnforce:
      process.env.CLOUDFLARE_ACCESS_ENFORCE ??
      process.env.NUXT_CLOUDFLARE_ACCESS_ENFORCE ??
      'false',
    cloudflareAccessAud:
      process.env.CLOUDFLARE_ACCESS_AUD ?? process.env.NUXT_CLOUDFLARE_ACCESS_AUD ?? '',
    cloudflareAccessJwksUrl:
      process.env.CLOUDFLARE_ACCESS_JWKS_URL ?? process.env.NUXT_CLOUDFLARE_ACCESS_JWKS_URL ?? '',
    googleClientId: process.env.GOOGLE_CLIENT_ID ?? '',
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
    googleRedirectUri:
      process.env.GOOGLE_REDIRECT_URI ?? process.env.NUXT_GOOGLE_REDIRECT_URI ?? '',
    controlPlaneSessionSecret: process.env.CONTROL_PLANE_SESSION_SECRET ?? '',
    localMockProvisioning: process.env.LOCAL_MOCK_PROVISIONING ?? 'false',
    public: {
      spacetimeHost:
        process.env.NUXT_PUBLIC_SPACETIMEDB_HOST ??
        process.env.VITE_SPACETIMEDB_HOST ??
        process.env.SPACETIMEDB_HOST ??
        'https://maincloud.spacetimedb.com',
      defaultSpacetimeDbName:
        process.env.NUXT_PUBLIC_SPACETIMEDB_DB_NAME ??
        process.env.VITE_SPACETIMEDB_DB_NAME ??
        process.env.SPACETIMEDB_DB_NAME ??
        'dace',
      streamApiKey: process.env.VITE_STREAM_API_KEY ?? process.env.STREAM_API_KEY ?? '',
    },
  },
  devServer: {
    port: 5173,
  },
  modules: ['@nuxt/eslint', ...(enablePwa ? ['@vite-pwa/nuxt'] : [])],
  ...pwaConfig,
  nitro: {
    preset: 'cloudflare_module',
    cloudflare: {
      nodeCompat: true,
    },
    publicAssets: [
      {
        dir: 'spacetimedb/dist',
        baseURL: '/__spacetimedb',
      },
    ],
  },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
});
