export type TimestampLike =
  | {
      microsSinceUnixEpoch: bigint;
    }
  | null
  | undefined;

export function formatTimestamp(timestamp: TimestampLike): string {
  if (!timestamp) {
    return 'never';
  }

  const milliseconds = Number(timestamp.microsSinceUnixEpoch / 1000n);
  return new Date(milliseconds).toLocaleString();
}

export function getPartnerSlot(slot: number | null | undefined): number | null {
  if (slot === 1) {
    return 2;
  }
  if (slot === 2) {
    return 1;
  }
  return null;
}

export function isFourDigitPin(value: string): boolean {
  return /^\d{4}$/.test(value.trim());
}

export function isCallLive(status: string | null | undefined): boolean {
  return status === 'ringing' || status === 'active';
}
