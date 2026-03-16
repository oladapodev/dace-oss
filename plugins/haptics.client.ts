import { defineNuxtPlugin } from '#app';

export default defineNuxtPlugin(() => {
  if (!import.meta.client) {
    return;
  }
  let lastTriggerAt = 0;

  const onPointerDown = (event: PointerEvent) => {
    const target = event.target as HTMLElement | null;
    if (!target) {
      return;
    }

    const interactive = target.closest(
      'button, [role="button"], a, input, select, textarea, [data-haptics="tap"]'
    );
    if (!interactive) {
      return;
    }

    if (interactive.closest('[data-haptics="off"]')) {
      return;
    }

    const now = performance.now();
    if (now - lastTriggerAt < 32) {
      return;
    }

    lastTriggerAt = now;
    try {
      if ('vibrate' in navigator) {
        navigator.vibrate(10);
      }
    } catch {
      // Ignore devices that do not support haptics.
    }
  };

  window.addEventListener('pointerdown', onPointerDown, { passive: true });
});
