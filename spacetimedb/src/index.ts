import { SenderError, schema, table, t } from 'spacetimedb/server';

const FIRST_SLOT = 1;
const SECOND_SLOT = 2;

const spacetimedb = schema({
  chatAccount: table(
    { public: true },
    {
      slot: t.u8().primaryKey(),
      name: t.string(),
      createdAt: t.timestamp(),
    }
  ),

  chatCredential: table(
    {},
    {
      slot: t.u8().primaryKey(),
      pin: t.string(),
    }
  ),

  loginAttempt: table(
    {}, // Private table, only reducers see this
    {
      sender: t.identity().primaryKey(),
      attempts: t.u32(),
      lastAttemptAt: t.timestamp(),
    }
  ),

  chatSession: table(
    { public: true },
    {
      sender: t.identity().primaryKey(),
      accountSlot: t.u8().unique(),
      loggedInAt: t.timestamp(),
    }
  ),

  presence: table(
    { public: true },
    {
      slot: t.u8().primaryKey(),
      online: t.bool(),
      lastSeen: t.timestamp(),
    }
  ),

  message: table(
    { public: true },
    {
      id: t.u64().primaryKey().autoInc(),
      senderSlot: t.u8(),
      recipientSlot: t.u8(),
      text: t.string(),
      kind: t.string(),
      gifUrl: t.string().optional(),
      createdAt: t.timestamp(),
    }
  ),

  messageReaction: table(
    { public: true },
    {
      id: t.u64().primaryKey().autoInc(),
      messageId: t.u64(),
      reactorSlot: t.u8(),
      emoji: t.string(),
      createdAt: t.timestamp(),
    }
  ),

  typingState: table(
    { public: true },
    {
      slot: t.u8().primaryKey(),
      targetSlot: t.u8(),
      isTyping: t.bool(),
      updatedAt: t.timestamp(),
    }
  ),

  callHistory: table(
    { public: true },
    {
      id: t.u64().primaryKey().autoInc(),
      callerSlot: t.u8(),
      recipientSlot: t.u8(),
      kind: t.string(),
      status: t.string(),
      startedAt: t.timestamp(),
      endedAt: t.timestamp().optional(),
    }
  ),

  sharedWallpaper: table(
    { public: true },
    {
      id: t.u64().primaryKey(),
      wallpaperId: t.string(),
      wallpaperContrast: t.u8(),
      updatedAt: t.timestamp(),
    }
  ),
});

export default spacetimedb;

type ChatContext = {
  // The reducer context type is inferred inside reducers, but helpers need a shared shape.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  db: any;
  sender: { toHexString(): string };
  timestamp: { microsSinceUnixEpoch: bigint };
};

function sameIdentity(left: { toHexString(): string }, right: { toHexString(): string }): boolean {
  return left.toHexString() === right.toHexString();
}

function trimRequired(value: string, label: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    throw new SenderError(`${label} is required`);
  }
  return trimmed;
}

function assertPin(pin: string): void {
  if (!/^\d{4}$/.test(pin)) {
    throw new SenderError('PIN must be exactly 4 digits');
  }
}

function getPartnerSlot(accountSlot: number): number {
  return accountSlot === FIRST_SLOT ? SECOND_SLOT : FIRST_SLOT;
}

function requireBootstrapped(ctx: ChatContext): void {
  const first = ctx.db.chatAccount.slot.find(FIRST_SLOT);
  const second = ctx.db.chatAccount.slot.find(SECOND_SLOT);
  if (!first || !second) {
    throw new SenderError('Chat has not been set up yet');
  }
}

function requireSession(ctx: ChatContext) {
  const session = ctx.db.chatSession.sender.find(ctx.sender);
  if (!session) {
    throw new SenderError('You must log in with your PIN first');
  }
  return session;
}

function setPresence(ctx: ChatContext, slot: number, online: boolean): void {
  const row = ctx.db.presence.slot.find(slot);
  if (!row) {
    ctx.db.presence.insert({ slot, online, lastSeen: ctx.timestamp });
    return;
  }
  ctx.db.presence.slot.update({ ...row, online, lastSeen: ctx.timestamp });
}

function setTypingState(ctx: ChatContext, slot: number, isTyping: boolean): void {
  const row = ctx.db.typingState.slot.find(slot);
  const targetSlot = getPartnerSlot(slot);
  if (!row) {
    ctx.db.typingState.insert({
      slot,
      targetSlot,
      isTyping,
      updatedAt: ctx.timestamp,
    });
    return;
  }
  ctx.db.typingState.slot.update({
    ...row,
    targetSlot,
    isTyping,
    updatedAt: ctx.timestamp,
  });
}

function assertCallKind(kind: string): 'voice' | 'video' {
  if (kind !== 'voice' && kind !== 'video') {
    throw new SenderError('Call kind must be voice or video');
  }

  return kind;
}

function findLatestActiveCall(
  ctx: ChatContext,
  callerSlot: number,
  recipientSlot: number,
  kind: 'voice' | 'video'
) {
  let latest: any | undefined;
  for (const row of ctx.db.callHistory.iter()) {
    const samePair =
      (row.callerSlot === callerSlot && row.recipientSlot === recipientSlot) ||
      (row.callerSlot === recipientSlot && row.recipientSlot === callerSlot);
    if (!samePair) {
      continue;
    }
    if (row.kind !== kind) {
      continue;
    }
    if (row.status !== 'active' || row.endedAt) {
      continue;
    }

    if (
      !latest ||
      row.startedAt.microsSinceUnixEpoch > latest.startedAt.microsSinceUnixEpoch ||
      (row.startedAt.microsSinceUnixEpoch === latest.startedAt.microsSinceUnixEpoch &&
        row.id > latest.id)
    ) {
      latest = row;
    }
  }

  return latest;
}

export const bootstrap_chat = spacetimedb.reducer(
  {
    firstName: t.string(),
    firstPin: t.string(),
    secondName: t.string(),
    secondPin: t.string(),
  },
  (ctx, { firstName, firstPin, secondName, secondPin }) => {
    if (ctx.db.chatAccount.slot.find(FIRST_SLOT) || ctx.db.chatAccount.slot.find(SECOND_SLOT)) {
      throw new SenderError('Chat setup is already complete');
    }

    const normalizedFirstName = trimRequired(firstName, 'First name');
    const normalizedSecondName = trimRequired(secondName, 'Second name');
    assertPin(firstPin);
    assertPin(secondPin);

    if (firstPin === secondPin) {
      throw new SenderError('Each person needs a different PIN');
    }

    ctx.db.chatAccount.insert({
      slot: FIRST_SLOT,
      name: normalizedFirstName,
      createdAt: ctx.timestamp,
    });
    ctx.db.chatAccount.insert({
      slot: SECOND_SLOT,
      name: normalizedSecondName,
      createdAt: ctx.timestamp,
    });

    ctx.db.chatCredential.insert({ slot: FIRST_SLOT, pin: firstPin });
    ctx.db.chatCredential.insert({ slot: SECOND_SLOT, pin: secondPin });

    ctx.db.presence.insert({
      slot: FIRST_SLOT,
      online: false,
      lastSeen: ctx.timestamp,
    });
    ctx.db.presence.insert({
      slot: SECOND_SLOT,
      online: false,
      lastSeen: ctx.timestamp,
    });

    ctx.db.typingState.insert({
      slot: FIRST_SLOT,
      targetSlot: SECOND_SLOT,
      isTyping: false,
      updatedAt: ctx.timestamp,
    });
    ctx.db.typingState.insert({
      slot: SECOND_SLOT,
      targetSlot: FIRST_SLOT,
      isTyping: false,
      updatedAt: ctx.timestamp,
    });

    ctx.db.sharedWallpaper.insert({
      id: 1n,
      wallpaperId: 'image-2',
      wallpaperContrast: 68,
      updatedAt: ctx.timestamp,
    });

    console.info('Chat bootstrapped for two accounts');
  }
);

export const login_with_pin = spacetimedb.reducer({ pin: t.string() }, (ctx, { pin }) => {
  requireBootstrapped(ctx);
  assertPin(pin);

  // 1. Check for existing login attempts and enforce cooldown
  const attemptRow = ctx.db.loginAttempt.sender.find(ctx.sender);
  const COOLDOWN_MICROS = 10_000_000n; // 10 seconds basic cooldown between attempts if failing
  const MAX_ATTEMPTS = 5;
  const LOCKOUT_MICROS = 300_000_000n; // 5 minutes lockout after 5 fails

  if (attemptRow) {
    const elapsed =
      ctx.timestamp.microsSinceUnixEpoch - attemptRow.lastAttemptAt.microsSinceUnixEpoch;

    // Hard lockout if they've failed too many times
    if (attemptRow.attempts >= MAX_ATTEMPTS && elapsed < LOCKOUT_MICROS) {
      const remainingMinutes = Math.ceil(Number(LOCKOUT_MICROS - elapsed) / 60_000_000);
      throw new SenderError(`Too many failed attempts. Try again in ${remainingMinutes} minutes.`);
    }

    // Basic spam prevention between individual attempts
    if (elapsed < COOLDOWN_MICROS) {
      throw new SenderError('Please wait a few seconds between login attempts.');
    }
  }

  // 2. Perform the PIN check
  let matchedSlot: number | undefined;
  for (const credential of ctx.db.chatCredential.iter()) {
    if (credential.pin === pin) {
      matchedSlot = credential.slot;
      break;
    }
  }

  // 3. Handle failure
  if (!matchedSlot) {
    if (attemptRow) {
      ctx.db.loginAttempt.sender.update({
        ...attemptRow,
        attempts: attemptRow.attempts + 1,
        lastAttemptAt: ctx.timestamp,
      });
    } else {
      ctx.db.loginAttempt.insert({
        sender: ctx.sender,
        attempts: 1,
        lastAttemptAt: ctx.timestamp,
      });
    }
    throw new SenderError('Wrong PIN');
  }

  // 4. Handle success - clear attempts on successful login
  if (attemptRow) {
    ctx.db.loginAttempt.sender.delete(ctx.sender);
  }

  const currentSession = ctx.db.chatSession.sender.find(ctx.sender);
  if (currentSession && currentSession.accountSlot !== matchedSlot) {
    setPresence(ctx, currentSession.accountSlot, false);
    setTypingState(ctx, currentSession.accountSlot, false);
    ctx.db.chatSession.sender.delete(ctx.sender);
  }

  const existingSlotSession = ctx.db.chatSession.accountSlot.find(matchedSlot);
  if (existingSlotSession && !sameIdentity(existingSlotSession.sender, ctx.sender)) {
    ctx.db.chatSession.sender.delete(existingSlotSession.sender);
  }

  const senderSession = ctx.db.chatSession.sender.find(ctx.sender);
  if (senderSession) {
    ctx.db.chatSession.sender.update({
      ...senderSession,
      accountSlot: matchedSlot,
      loggedInAt: ctx.timestamp,
    });
  } else {
    ctx.db.chatSession.insert({
      sender: ctx.sender,
      accountSlot: matchedSlot,
      loggedInAt: ctx.timestamp,
    });
  }

  setPresence(ctx, matchedSlot, true);
  setTypingState(ctx, matchedSlot, false);
  console.info(`PIN login succeeded for slot ${matchedSlot}`);
});

export const logout = spacetimedb.reducer((ctx) => {
  const session = ctx.db.chatSession.sender.find(ctx.sender);
  if (!session) {
    return;
  }

  ctx.db.chatSession.sender.delete(ctx.sender);
  setPresence(ctx, session.accountSlot, false);
  setTypingState(ctx, session.accountSlot, false);
  console.info(`Logged out slot ${session.accountSlot}`);
});

export const send_message = spacetimedb.reducer(
  {
    text: t.string(),
    kind: t.string(),
    gifUrl: t.string().optional(),
  },
  (ctx, { text, kind, gifUrl }) => {
    const session = requireSession(ctx);
    const normalizedText = text.trim();
    const normalizedGifUrl = gifUrl?.trim();

    if (kind !== 'text' && kind !== 'gif') {
      throw new SenderError('Message kind must be text or gif');
    }
    if (kind === 'text' && !normalizedText) {
      throw new SenderError('Message text is required');
    }
    if (kind === 'gif' && !normalizedGifUrl) {
      throw new SenderError('GIF URL is required');
    }

    ctx.db.message.insert({
      id: 0n,
      senderSlot: session.accountSlot,
      recipientSlot: getPartnerSlot(session.accountSlot),
      text: normalizedText,
      kind,
      gifUrl: normalizedGifUrl,
      createdAt: ctx.timestamp,
    });
    console.info(`Message sent from slot ${session.accountSlot}`);
  }
);

export const set_message_reaction = spacetimedb.reducer(
  {
    messageId: t.u64(),
    emoji: t.string().optional(),
  },
  (ctx, { messageId, emoji }) => {
    const session = requireSession(ctx);
    const message = ctx.db.message.id.find(messageId);
    if (!message) {
      throw new SenderError('Message not found');
    }

    const isParticipant =
      message.senderSlot === session.accountSlot || message.recipientSlot === session.accountSlot;
    if (!isParticipant) {
      throw new SenderError('You can only react to messages in your conversation');
    }

    const normalizedEmoji = emoji?.trim();

    let existingReaction: any | undefined;
    for (const row of ctx.db.messageReaction.iter()) {
      if (row.messageId === messageId && row.reactorSlot === session.accountSlot) {
        existingReaction = row;
        break;
      }
    }

    if (!normalizedEmoji) {
      if (existingReaction) {
        ctx.db.messageReaction.id.delete(existingReaction.id);
      }
      return;
    }

    if (existingReaction) {
      ctx.db.messageReaction.id.update({
        ...existingReaction,
        emoji: normalizedEmoji,
        createdAt: ctx.timestamp,
      });
      return;
    }

    ctx.db.messageReaction.insert({
      id: 0n,
      messageId,
      reactorSlot: session.accountSlot,
      emoji: normalizedEmoji,
      createdAt: ctx.timestamp,
    });
  }
);

export const set_typing = spacetimedb.reducer((ctx) => {
  const session = requireSession(ctx);
  setTypingState(ctx, session.accountSlot, true);
});

export const clear_typing = spacetimedb.reducer((ctx) => {
  const session = requireSession(ctx);
  setTypingState(ctx, session.accountSlot, false);
});

export const log_call_started = spacetimedb.reducer({ kind: t.string() }, (ctx, { kind }) => {
  const session = requireSession(ctx);
  const normalizedKind = assertCallKind(kind);
  const recipientSlot = getPartnerSlot(session.accountSlot);

  ctx.db.callHistory.insert({
    id: 0n,
    callerSlot: session.accountSlot,
    recipientSlot,
    kind: normalizedKind,
    status: 'active',
    startedAt: ctx.timestamp,
    endedAt: undefined,
  });
});

export const log_call_ended = spacetimedb.reducer({ kind: t.string() }, (ctx, { kind }) => {
  const session = requireSession(ctx);
  const normalizedKind = assertCallKind(kind);
  const recipientSlot = getPartnerSlot(session.accountSlot);
  const activeCall = findLatestActiveCall(ctx, session.accountSlot, recipientSlot, normalizedKind);

  if (activeCall) {
    ctx.db.callHistory.id.update({
      ...activeCall,
      status: 'completed',
      endedAt: ctx.timestamp,
    });
    return;
  }

  ctx.db.callHistory.insert({
    id: 0n,
    callerSlot: session.accountSlot,
    recipientSlot,
    kind: normalizedKind,
    status: 'completed',
    startedAt: ctx.timestamp,
    endedAt: ctx.timestamp,
  });
});

export const log_call_canceled = spacetimedb.reducer({ kind: t.string() }, (ctx, { kind }) => {
  const session = requireSession(ctx);
  const normalizedKind = assertCallKind(kind);
  const recipientSlot = getPartnerSlot(session.accountSlot);
  const activeCall = findLatestActiveCall(ctx, session.accountSlot, recipientSlot, normalizedKind);

  if (activeCall) {
    ctx.db.callHistory.id.update({
      ...activeCall,
      status: 'canceled',
      endedAt: ctx.timestamp,
    });
    return;
  }

  ctx.db.callHistory.insert({
    id: 0n,
    callerSlot: session.accountSlot,
    recipientSlot,
    kind: normalizedKind,
    status: 'canceled',
    startedAt: ctx.timestamp,
    endedAt: ctx.timestamp,
  });
});

export const log_missed_call = spacetimedb.reducer({ kind: t.string() }, (ctx, { kind }) => {
  const session = requireSession(ctx);
  const normalizedKind = assertCallKind(kind);
  const recipientSlot = getPartnerSlot(session.accountSlot);
  const activeCall = findLatestActiveCall(ctx, session.accountSlot, recipientSlot, normalizedKind);

  if (activeCall) {
    ctx.db.callHistory.id.update({
      ...activeCall,
      status: 'missed',
      endedAt: ctx.timestamp,
    });
    return;
  }

  ctx.db.callHistory.insert({
    id: 0n,
    callerSlot: session.accountSlot,
    recipientSlot,
    kind: normalizedKind,
    status: 'missed',
    startedAt: ctx.timestamp,
    endedAt: ctx.timestamp,
  });
});

export const update_shared_wallpaper = spacetimedb.reducer(
  {
    wallpaperId: t.string(),
    wallpaperContrast: t.u8(),
  },
  (ctx, { wallpaperId, wallpaperContrast }) => {
    requireSession(ctx);
    const trimmedId = wallpaperId.trim();
    if (!trimmedId) throw new SenderError('wallpaperId is required');
    const existing = ctx.db.sharedWallpaper.id.find(1n);
    if (existing) {
      ctx.db.sharedWallpaper.id.update({
        ...existing,
        wallpaperId: trimmedId,
        wallpaperContrast,
        updatedAt: ctx.timestamp,
      });
    } else {
      ctx.db.sharedWallpaper.insert({
        id: 1n,
        wallpaperId: trimmedId,
        wallpaperContrast,
        updatedAt: ctx.timestamp,
      });
    }
  }
);

export const onConnect = spacetimedb.clientConnected((ctx) => {
  console.info(`Client connected: ${ctx.sender.toHexString()}`);
});

export const onDisconnect = spacetimedb.clientDisconnected((ctx) => {
  const session = ctx.db.chatSession.sender.find(ctx.sender);
  if (!session) {
    console.info(`Client disconnected without session: ${ctx.sender.toHexString()}`);
    return;
  }

  ctx.db.chatSession.sender.delete(ctx.sender);
  setPresence(ctx, session.accountSlot, false);
  setTypingState(ctx, session.accountSlot, false);
  console.info(`Client disconnected for slot ${session.accountSlot}`);
});
