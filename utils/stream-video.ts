export type StreamCallMode = 'voice' | 'video';

const SLOT_ONE_USER_ID = 'love-chat-slot-1';
const SLOT_TWO_USER_ID = 'love-chat-slot-2';

export function getStreamUserId(slot: number | null | undefined): string | null {
  if (slot === 1) {
    return SLOT_ONE_USER_ID;
  }
  if (slot === 2) {
    return SLOT_TWO_USER_ID;
  }
  return null;
}

export function getPartnerStreamUserId(slot: number | null | undefined): string | null {
  if (slot === 1) {
    return SLOT_TWO_USER_ID;
  }
  if (slot === 2) {
    return SLOT_ONE_USER_ID;
  }
  return null;
}

export function getStreamDisplayName(name: string | null | undefined, slot: number): string {
  const trimmed = name?.trim();
  if (trimmed) {
    return trimmed;
  }
  return `Love chat slot ${slot}`;
}

export function createStreamCallId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `love-chat-${Date.now()}`;
}

export function getStreamCallMode(value: unknown): StreamCallMode | null {
  return value === 'voice' || value === 'video' ? value : null;
}
