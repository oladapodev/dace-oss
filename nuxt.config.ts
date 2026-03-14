import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  telemetry: false,
  ssr: true,
  app: {
    head: {
      title: 'DACE',
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover',
        },
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/png',
          href: '/favicon-round.png',
        },
      ],
    },
  },
  runtimeConfig: {
    streamApiKey: process.env.STREAM_API_KEY ?? process.env.VITE_STREAM_API_KEY ?? '',
    streamApiSecret: process.env.STREAM_API_SECRET ?? '',
    streamCallType: process.env.STREAM_CALL_TYPE ?? 'default',
    streamTokenTtlSeconds: Number(process.env.STREAM_TOKEN_TTL_SECONDS ?? 3600),
    public: {
      streamApiKey: process.env.VITE_STREAM_API_KEY ?? process.env.STREAM_API_KEY ?? '',
    },
  },
  devServer: {
    port: 5173,
  },
  modules: ['@nuxt/eslint'],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
});
