import { describe, expect, it } from 'vitest';
import { formatTimestamp, getPartnerSlot, isCallLive, isFourDigitPin } from '../utils/chat';

describe('chat utils', () => {
  it('validates four-digit pins', () => {
    expect(isFourDigitPin('1234')).toBe(true);
    expect(isFourDigitPin(' 1234 ')).toBe(true);
    expect(isFourDigitPin('123')).toBe(false);
    expect(isFourDigitPin('abcd')).toBe(false);
  });

  it('resolves the partner slot for a two-person chat', () => {
    expect(getPartnerSlot(1)).toBe(2);
    expect(getPartnerSlot(2)).toBe(1);
    expect(getPartnerSlot(3)).toBeNull();
    expect(getPartnerSlot(null)).toBeNull();
  });

  it('recognizes live call statuses', () => {
    expect(isCallLive('ringing')).toBe(true);
    expect(isCallLive('active')).toBe(true);
    expect(isCallLive('ended')).toBe(false);
    expect(isCallLive(undefined)).toBe(false);
  });

  it('formats timestamps from microseconds', () => {
    const formatted = formatTimestamp({
      microsSinceUnixEpoch: 1_700_000_000_000_000n,
    });

    expect(formatted).not.toBe('never');
    expect(typeof formatted).toBe('string');
  });

  it('returns a fallback label for missing timestamps', () => {
    expect(formatTimestamp(undefined)).toBe('never');
    expect(formatTimestamp(null)).toBe('never');
  });
});
