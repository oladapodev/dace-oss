import { useStorage } from 'nitropack/runtime';

export default defineEventHandler(async () => {
  const storage = useStorage('/assets');
  const targetKey = 'server:spacetimedb:bundle.js';
  const keys = await storage.getKeys();
  const value = await storage.getItem(targetKey);
  const meta = await storage.getMeta(targetKey);

  return {
    targetKey,
    keyCount: keys.length,
    keys: keys.slice(0, 50),
    hasTarget: await storage.hasItem(targetKey),
    valueType: typeof value,
    valueLength: typeof value === 'string' ? value.length : null,
    meta,
  };
});
