import { useWebHaptics } from 'web-haptics/vue';

type HapticSegment = {
  duration: number;
};

type HapticOptions = {
  intensity?: number;
};

export const useAppHaptics = () => {
  const { trigger } = useWebHaptics();

  const run = (pattern?: HapticSegment[], options?: HapticOptions) => {
    if (!import.meta.client) {
      return;
    }

    try {
      if (pattern) {
        trigger(pattern as any, options as any);
        return;
      }

      trigger();
    } catch {
      // Ignore unsupported devices or unavailable haptics APIs.
    }
  };

  const tap = () => run();
  const light = () => run([{ duration: 8 }], { intensity: 0.25 });
  const medium = () => run([{ duration: 14 }], { intensity: 0.45 });
  const heavy = () => run([{ duration: 22 }], { intensity: 0.7 });
  const success = () => run([{ duration: 18 }], { intensity: 0.6 });
  const warning = () => run([{ duration: 24 }], { intensity: 0.7 });
  const error = () => run([{ duration: 40 }], { intensity: 0.95 });
  const selection = () => run([{ duration: 8 }], { intensity: 0.3 });
  const nudge = () => run([{ duration: 12 }], { intensity: 0.4 });
  const buzz = () => run([{ duration: 60 }], { intensity: 0.55 });
  const custom = (pattern: HapticSegment[], intensity = 0.3) => run(pattern, { intensity });

  return {
    tap,
    light,
    medium,
    heavy,
    success,
    warning,
    error,
    selection,
    nudge,
    buzz,
    custom,
  };
};
