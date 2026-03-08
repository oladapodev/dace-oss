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

  typingState: table(
    { public: true },
    {
      slot: t.u8().primaryKey(),
      targetSlot: t.u8(),
      isTyping: t.bool(),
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

    console.info('Chat bootstrapped for two accounts');
  }
);

export const login_with_pin = spacetimedb.reducer({ pin: t.string() }, (ctx, { pin }) => {
  requireBootstrapped(ctx);
  assertPin(pin);

  let matchedSlot: number | undefined;
  for (const credential of ctx.db.chatCredential.iter()) {
    if (credential.pin === pin) {
      matchedSlot = credential.slot;
      break;
    }
  }

  if (!matchedSlot) {
    throw new SenderError('Wrong PIN');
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

export const set_typing = spacetimedb.reducer((ctx) => {
  const session = requireSession(ctx);
  setTypingState(ctx, session.accountSlot, true);
});

export const clear_typing = spacetimedb.reducer((ctx) => {
  const session = requireSession(ctx);
  setTypingState(ctx, session.accountSlot, false);
});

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
