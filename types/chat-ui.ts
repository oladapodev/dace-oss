import type { TimestampLike } from '../utils/chat';

export type ChatAccountView = {
  slot: number;
  name: string;
  createdAt: TimestampLike;
};

export type ChatSessionView = {
  accountSlot: number;
};

export type PresenceView = {
  slot: number;
  online: boolean;
  lastSeen: TimestampLike;
};

export type MessageView = {
  id: bigint;
  senderSlot: number;
  recipientSlot: number;
  text: string;
  kind: string;
  gifUrl?: string | null;
  createdAt: TimestampLike;
};
