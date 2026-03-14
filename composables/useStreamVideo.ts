import { Call, CallingState, StreamVideoClient } from '@stream-io/video-client';
import { computed, ref, shallowRef, watch, type Ref } from 'vue';
import {
  createStreamCallId,
  getPartnerStreamUserId,
  getStreamCallMode,
  getStreamDisplayName,
  getStreamUserId,
  type StreamCallMode,
} from '../utils/stream-video';

type StreamTokenPayload = {
  apiKey: string;
  callType: string;
  expiresAt: number;
  token: string;
  user: {
    custom?: Record<string, unknown>;
    id: string;
    name: string;
  };
};

type CallPhase =
  | 'idle'
  | 'starting'
  | 'ringing-incoming'
  | 'ringing-outgoing'
  | 'joining'
  | 'joined'
  | 'leaving'
  | 'ended'
  | 'error';

type CallOperation =
  | 'start-voice'
  | 'start-video'
  | 'accept'
  | 'reject'
  | 'leave'
  | 'end'
  | 'toggle-mute'
  | 'toggle-camera';

type EventLike = {
  call_cid?: string;
  type: string;
};

const CALL_REQUEST_TIMEOUT_MS = 20_000;
const CALL_TRANSITION_TIMEOUT_MS = 30_000;
const UI_IGNORED_EVENT_TYPES = new Set([
  'call.session_participant_count_updated',
  'mic.capture_report',
]);

function toMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return String(error);
}

function attachStream(
  element: HTMLMediaElement | null,
  stream: MediaStream | undefined,
  muted: boolean
): void {
  if (!element) {
    return;
  }

  const currentStream = element.srcObject as MediaStream | null;

  if (!stream) {
    if (currentStream) {
      element.pause();
      element.srcObject = null;
    }
    element.muted = muted;
    return;
  }

  if (currentStream !== stream) {
    element.srcObject = stream;
  }
  element.autoplay = true;
  element.setAttribute('playsinline', 'true');
  if (element.muted !== muted) {
    element.muted = muted;
  }

  if (element.paused) {
    void element.play().catch(() => {});
  }
}

function coerceMediaStream(value: unknown): MediaStream | undefined {
  if (!value) {
    return undefined;
  }

  if (value instanceof MediaStream) {
    return value;
  }

  if (typeof MediaStreamTrack !== 'undefined' && value instanceof MediaStreamTrack) {
    return new MediaStream([value]);
  }

  const candidate = value as {
    mediaStream?: unknown;
    mediaStreamTrack?: unknown;
    track?: unknown;
  };

  if (candidate.mediaStream instanceof MediaStream) {
    return candidate.mediaStream;
  }

  if (
    typeof MediaStreamTrack !== 'undefined' &&
    candidate.mediaStreamTrack instanceof MediaStreamTrack
  ) {
    return new MediaStream([candidate.mediaStreamTrack]);
  }

  if (typeof MediaStreamTrack !== 'undefined' && candidate.track instanceof MediaStreamTrack) {
    return new MediaStream([candidate.track]);
  }

  return undefined;
}

function getParticipantMediaStream(
  participant: Record<string, unknown> | undefined,
  kind: 'audio' | 'video'
): MediaStream | undefined {
  if (!participant) {
    return undefined;
  }

  const direct = coerceMediaStream(participant[`${kind}Stream`]);
  if (direct) {
    return direct;
  }

  const publishedTracks = participant.publishedTracks as Record<string, unknown> | undefined;
  const key = kind === 'video' ? 'videoTrack' : 'audioTrack';
  return coerceMediaStream(publishedTracks?.[key]);
}

function extractAudioStream(stream: MediaStream | undefined): MediaStream | undefined {
  if (!stream) {
    return undefined;
  }

  const audioTracks = stream.getAudioTracks();
  if (audioTracks.length === 0) {
    return undefined;
  }

  return new MediaStream(audioTracks);
}

function dedupeCalls(nextCalls: Call[]): Call[] {
  const uniqueCalls = new Map<string, Call>();
  for (const call of nextCalls) {
    uniqueCalls.set(call.cid, call);
  }
  return [...uniqueCalls.values()];
}

function isUiRelevantEvent(type: string): boolean {
  return !UI_IGNORED_EVENT_TYPES.has(type);
}

function isLiveCallingState(state: CallingState): boolean {
  return (
    state === CallingState.RINGING ||
    state === CallingState.JOINING ||
    state === CallingState.JOINED ||
    state === CallingState.RECONNECTING ||
    state === CallingState.MIGRATING ||
    state === CallingState.OFFLINE
  );
}

function rankCall(call: Call): number {
  switch (call.state.callingState) {
    case CallingState.JOINED:
      return 6;
    case CallingState.JOINING:
      return 5;
    case CallingState.RINGING:
      return 4;
    case CallingState.IDLE:
    case CallingState.UNKNOWN:
      return 3;
    case CallingState.RECONNECTING:
    case CallingState.MIGRATING:
    case CallingState.OFFLINE:
      return 2;
    case CallingState.LEFT:
    case CallingState.RECONNECTING_FAILED:
      return 1;
    default:
      return 0;
  }
}

function isSettlingPhase(phase: CallPhase): boolean {
  return phase === 'starting' || phase === 'joining' || phase === 'leaving';
}

function isStaleSettlingCall(call: Call): boolean {
  return (
    !call.ringing &&
    (call.state.callingState === CallingState.IDLE ||
      call.state.callingState === CallingState.UNKNOWN)
  );
}

function selectCurrentCall(calls: Call[], allowSettlingCall: boolean): Call | null {
  const liveCalls = calls
    .filter(
      (call) =>
        isLiveCallingState(call.state.callingState) ||
        call.ringing ||
        (allowSettlingCall &&
          (call.state.callingState === CallingState.IDLE ||
            call.state.callingState === CallingState.UNKNOWN))
    )
    .sort((left, right) => {
      const byRank = rankCall(right) - rankCall(left);
      if (byRank !== 0) {
        return byRank;
      }

      const leftCreatedAt = left.state.createdAt?.getTime() ?? 0;
      const rightCreatedAt = right.state.createdAt?.getTime() ?? 0;
      return rightCreatedAt - leftCreatedAt;
    });

  return liveCalls[0] ?? null;
}

function shouldPreserveCall(
  call: Call | null,
  phase: CallPhase,
  pendingOperation: CallOperation | null
) {
  if (!call) {
    return false;
  }

  if (call.state.callingState === CallingState.LEFT) {
    return false;
  }

  return (
    call.ringing ||
    isLiveCallingState(call.state.callingState) ||
    (isSettlingPhase(phase) &&
      (call.state.callingState === CallingState.IDLE ||
        call.state.callingState === CallingState.UNKNOWN)) ||
    pendingOperation !== null ||
    isSettlingPhase(phase)
  );
}

function resolvePhase(
  call: Call | null,
  currentUserId: string,
  previousPhase: CallPhase
): CallPhase {
  if (!call) {
    return previousPhase === 'error' ? 'error' : 'idle';
  }

  switch (call.state.callingState) {
    case CallingState.RINGING:
      return call.state.createdBy?.id === currentUserId ? 'ringing-outgoing' : 'ringing-incoming';
    case CallingState.JOINING:
      return 'joining';
    case CallingState.JOINED:
    case CallingState.RECONNECTING:
    case CallingState.MIGRATING:
    case CallingState.OFFLINE:
      return 'joined';
    case CallingState.LEFT:
      return 'ended';
    case CallingState.IDLE:
    case CallingState.UNKNOWN:
      if (
        previousPhase === 'starting' ||
        previousPhase === 'ringing-incoming' ||
        previousPhase === 'ringing-outgoing' ||
        previousPhase === 'joining'
      ) {
        return previousPhase;
      }
      if (call.ringing) {
        return call.state.createdBy?.id === currentUserId ? 'ringing-outgoing' : 'ringing-incoming';
      }
      return 'idle';
    case CallingState.RECONNECTING_FAILED:
      return 'error';
    default:
      return 'idle';
  }
}

function formatOperation(operation: CallOperation | null): string {
  switch (operation) {
    case 'start-voice':
      return 'starting voice call';
    case 'start-video':
      return 'starting video call';
    case 'accept':
      return 'accepting call';
    case 'reject':
      return 'rejecting call';
    case 'leave':
      return 'leaving call';
    case 'end':
      return 'ending call';
    case 'toggle-mute':
      return 'updating microphone';
    case 'toggle-camera':
      return 'updating camera';
    default:
      return 'ready';
  }
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number, message: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(message));
    }, timeoutMs);

    promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((error) => {
        clearTimeout(timer);
        reject(error);
      });
  });
}

async function ensureMediaPermission(mode: StreamCallMode): Promise<void> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    return;
  }

  const constraints =
    mode === 'video'
      ? ({ audio: true, video: true } as MediaStreamConstraints)
      : ({ audio: true, video: false } as MediaStreamConstraints);

  try {
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    stream.getTracks().forEach((track) => track.stop());
  } catch {
    throw new Error(
      mode === 'video'
        ? 'Camera and microphone permission is required for video calls.'
        : 'Microphone permission is required for voice calls.'
    );
  }
}

function waitForCallState(
  call: Call,
  allowedStates: CallingState[],
  timeoutMs: number,
  timeoutMessage: string
): Promise<CallingState> {
  const currentState = call.state.callingState;
  if (allowedStates.includes(currentState)) {
    return Promise.resolve(currentState);
  }

  return new Promise<CallingState>((resolve, reject) => {
    let settled = false;

    const finish = (result: { error?: Error; state?: CallingState }) => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timer);
      subscription.unsubscribe();

      if (result.error) {
        reject(result.error);
        return;
      }

      resolve(result.state ?? call.state.callingState);
    };

    const timer = setTimeout(() => {
      finish({
        error: new Error(`${timeoutMessage} Current Stream state: ${call.state.callingState}.`),
      });
    }, timeoutMs);

    const subscription = call.state.callingState$.subscribe((state) => {
      if (allowedStates.includes(state)) {
        finish({ state });
        return;
      }

      if (state === CallingState.LEFT && !allowedStates.includes(CallingState.LEFT)) {
        finish({
          error: new Error('The call ended before it reached the expected state.'),
        });
      }
    });
  });
}

export function useStreamVideo(
  localVideoElement: Ref<HTMLVideoElement | null>,
  remoteVideoElement: Ref<HTMLVideoElement | null>,
  remoteAudioElement: Ref<HTMLAudioElement | null>
) {
  const runtimeConfig = useRuntimeConfig();

  const client = shallowRef<StreamVideoClient | null>(null);
  const currentCall = shallowRef<Call | null>(null);
  const calls = shallowRef<Call[]>([]);
  const phase = ref<CallPhase>('idle');
  const connectionLabel = ref<'idle' | 'connecting' | 'connected' | 'disconnected'>('idle');
  const currentUserId = ref('');
  const currentUserName = ref('');
  const partnerUserId = ref('');
  const callType = ref('default');
  const pendingMode = ref<StreamCallMode | null>(null);
  const pendingOperation = ref<CallOperation | null>(null);
  const isMuted = ref(false);
  const isCameraEnabled = ref(false);
  const hasRemoteParticipant = ref(false);
  const hasRemoteVideo = ref(false);
  const micLevel = ref(0);
  const lastError = ref('');
  const lastClientEvent = shallowRef<EventLike | null>(null);
  const lastCallEvent = shallowRef<EventLike | null>(null);

  let clientCleanup: Array<() => void> = [];
  let callCleanup: Array<() => void> = [];
  let mediaBindingCleanup: Array<() => void> = [];
  let mediaBindingSignature = '';
  let connectPromise: Promise<void> | null = null;
  let disconnectPromise: Promise<void> | null = null;
  let micMeterRaf: number | null = null;
  let micAudioContext: AudioContext | null = null;
  let micAnalyser: AnalyserNode | null = null;
  let micSource: MediaStreamAudioSourceNode | null = null;
  let activeMicTrackId = '';
  let remoteGoneTimer: ReturnType<typeof setTimeout> | null = null;

  function resetRemoteGoneTimer(): void {
    if (remoteGoneTimer !== null) {
      clearTimeout(remoteGoneTimer);
      remoteGoneTimer = null;
    }
  }

  function stopMicMeter(): void {
    if (micMeterRaf !== null) {
      cancelAnimationFrame(micMeterRaf);
      micMeterRaf = null;
    }

    micSource?.disconnect();
    micAnalyser?.disconnect();
    micSource = null;
    micAnalyser = null;

    if (micAudioContext) {
      void micAudioContext.close().catch(() => {});
      micAudioContext = null;
    }

    activeMicTrackId = '';
    micLevel.value = 0;
  }

  function startMicMeter(stream: MediaStream | undefined, enabled: boolean): void {
    if (typeof window === 'undefined') {
      return;
    }

    if (!enabled || !stream) {
      stopMicMeter();
      return;
    }

    const track = stream.getAudioTracks()[0];
    if (!track) {
      stopMicMeter();
      return;
    }

    if (activeMicTrackId === track.id && micMeterRaf !== null) {
      return;
    }

    stopMicMeter();

    try {
      const AudioContextCtor = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextCtor) {
        return;
      }

      micAudioContext = new AudioContextCtor();
      micAnalyser = micAudioContext.createAnalyser();
      micAnalyser.fftSize = 256;
      micAnalyser.smoothingTimeConstant = 0.7;
      micSource = micAudioContext.createMediaStreamSource(new MediaStream([track]));
      micSource.connect(micAnalyser);
      activeMicTrackId = track.id;

      const data = new Uint8Array(micAnalyser.fftSize);
      const tick = () => {
        if (!micAnalyser || !track.enabled || track.readyState !== 'live') {
          micLevel.value = 0;
          micMeterRaf = requestAnimationFrame(tick);
          return;
        }

        micAnalyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i += 1) {
          const sample = (data[i] - 128) / 128;
          sum += sample * sample;
        }
        const rms = Math.sqrt(sum / data.length);
        const normalized = Math.min(1, rms * 3.8);
        micLevel.value = micLevel.value * 0.55 + normalized * 0.45;
        micMeterRaf = requestAnimationFrame(tick);
      };

      micMeterRaf = requestAnimationFrame(tick);
    } catch (error) {
      console.log('Mic meter setup failed', error);
      stopMicMeter();
    }
  }

  function cleanupMediaBindings(): void {
    mediaBindingCleanup.forEach((cleanup) => cleanup());
    mediaBindingCleanup = [];
    mediaBindingSignature = '';
  }

  function bindCallMediaElements(call: Call | null): void {
    if (!call) {
      cleanupMediaBindings();
      return;
    }

    const localParticipant = call.state.localParticipant as
      | { sessionId?: string }
      | undefined;
    const remoteParticipant = call.state.participants.find((participant) => !participant.isLocalParticipant) as
      | { sessionId?: string }
      | undefined;

    const localSessionId = localParticipant?.sessionId || '';
    const remoteSessionId = remoteParticipant?.sessionId || '';
    const nextSignature = [
      call.cid,
      localSessionId,
      remoteSessionId,
      Boolean(localVideoElement.value),
      Boolean(remoteVideoElement.value),
      Boolean(remoteAudioElement.value),
    ].join('|');

    if (mediaBindingSignature === nextSignature) {
      return;
    }

    cleanupMediaBindings();
    mediaBindingSignature = nextSignature;

    const callMedia = call as any;

    if (localVideoElement.value && localSessionId) {
      localVideoElement.value.muted = true;
      localVideoElement.value.setAttribute('playsinline', 'true');
      const unbindLocalVideo = callMedia.bindVideoElement?.(
        localVideoElement.value,
        localSessionId,
        'videoTrack'
      );
      if (typeof unbindLocalVideo === 'function') {
        mediaBindingCleanup.push(unbindLocalVideo);
      }
    }

    if (remoteVideoElement.value && remoteSessionId) {
      remoteVideoElement.value.muted = true;
      remoteVideoElement.value.setAttribute('playsinline', 'true');

      const untrackRemoteVideo = callMedia.trackElementVisibility?.(
        remoteVideoElement.value,
        remoteSessionId,
        'videoTrack'
      );
      if (typeof untrackRemoteVideo === 'function') {
        mediaBindingCleanup.push(untrackRemoteVideo);
      }

      const unbindRemoteVideo = callMedia.bindVideoElement?.(
        remoteVideoElement.value,
        remoteSessionId,
        'videoTrack'
      );
      if (typeof unbindRemoteVideo === 'function') {
        mediaBindingCleanup.push(unbindRemoteVideo);
      }
    }

    if (remoteAudioElement.value && remoteSessionId) {
      remoteAudioElement.value.muted = false;
      remoteAudioElement.value.setAttribute('playsinline', 'true');
      const unbindRemoteAudio = callMedia.bindAudioElement?.(
        remoteAudioElement.value,
        remoteSessionId
      );
      if (typeof unbindRemoteAudio === 'function') {
        mediaBindingCleanup.push(unbindRemoteAudio);
      }
    }
  }

  function clearMedia(): void {
    cleanupMediaBindings();
    resetRemoteGoneTimer();
    stopMicMeter();
    attachStream(localVideoElement.value, undefined, true);
    attachStream(remoteVideoElement.value, undefined, false);
    attachStream(remoteAudioElement.value, undefined, false);
  }

  function syncDeviceState(call: Call | null): void {
    if (!call) {
      isMuted.value = false;
      isCameraEnabled.value = false;
      hasRemoteParticipant.value = false;
      hasRemoteVideo.value = false;
      clearMedia();
      return;
    }

    isMuted.value = !call.microphone.enabled;
    isCameraEnabled.value = call.camera.enabled;
    hasRemoteParticipant.value = call.state.remoteParticipants.length > 0;
    bindCallMediaElements(call);

    const localParticipant = call.state.localParticipant as unknown as
      | Record<string, unknown>
      | undefined;
    const participantPool =
      call.state.remoteParticipants.length > 0
        ? (call.state.remoteParticipants as unknown as Array<Record<string, unknown>>)
        : (call.state.participants.filter(
            (participant) => !participant.isLocalParticipant
          ) as unknown as Array<Record<string, unknown>>);

    const remoteVideoParticipant = participantPool.find(
      (participant) => getParticipantMediaStream(participant, 'video') !== undefined
    );
    const remoteAudioParticipant = participantPool.find(
      (participant) => getParticipantMediaStream(participant, 'audio') !== undefined
    );

    const localVideoStream = getParticipantMediaStream(localParticipant, 'video');
    const localAudioStream =
      getParticipantMediaStream(localParticipant, 'audio') ?? extractAudioStream(localVideoStream);
    const remoteVideoStream = getParticipantMediaStream(remoteVideoParticipant, 'video');
    const remoteAudioStreamFromParticipant =
      getParticipantMediaStream(remoteAudioParticipant, 'audio') ??
      getParticipantMediaStream(remoteVideoParticipant, 'audio');
    const remoteAudioStream =
      remoteAudioStreamFromParticipant ?? extractAudioStream(remoteVideoStream);

    hasRemoteVideo.value = Boolean(remoteVideoStream);

    attachStream(localVideoElement.value, localVideoStream, true);
    // Keep video muted to satisfy autoplay policies; remote audio is rendered via remoteAudioElement.
    attachStream(remoteVideoElement.value, remoteVideoStream, true);
    attachStream(
      remoteAudioElement.value,
      remoteAudioStream,
      false
    );

    startMicMeter(localAudioStream, call.microphone.enabled);
  }

  watch(
    [localVideoElement, remoteVideoElement, remoteAudioElement],
    () => {
      // Re-apply existing streams when call UI mounts/remounts media elements.
      bindCallMediaElements(currentCall.value);
      syncDeviceState(currentCall.value);
    },
    { flush: 'post' }
  );

  watch(
    [hasRemoteParticipant, phase, pendingOperation, currentCall],
    ([hasRemote, currentPhase, currentPending, call]) => {
      if (!call || currentPhase !== 'joined' || currentPending !== null) {
        resetRemoteGoneTimer();
        return;
      }

      if (hasRemote) {
        resetRemoteGoneTimer();
        return;
      }

      if (remoteGoneTimer !== null) {
        return;
      }

      remoteGoneTimer = setTimeout(() => {
        remoteGoneTimer = null;
        if (
          currentCall.value?.cid === call.cid &&
          phase.value === 'joined' &&
          !hasRemoteParticipant.value &&
          pendingOperation.value === null
        ) {
          void leaveCall().catch((error) => {
            console.log('Auto-leave after remote participant left failed', error);
          });
        }
      }, 1500);
    }
  );

  function cleanupCallObservers(): void {
    callCleanup.forEach((cleanup) => cleanup());
    callCleanup = [];
    cleanupMediaBindings();
  }

  function cleanupClientObservers(): void {
    clientCleanup.forEach((cleanup) => cleanup());
    clientCleanup = [];
  }

  function syncCurrentCall(nextCalls: Call[]): void {
    const allowSettlingCall = pendingOperation.value !== null || isSettlingPhase(phase.value);
    const mergedCalls = dedupeCalls(
      shouldPreserveCall(currentCall.value, phase.value, pendingOperation.value)
        ? [...nextCalls, currentCall.value as Call]
        : nextCalls
    ).filter((call) => allowSettlingCall || !isStaleSettlingCall(call));
    calls.value = mergedCalls;

    const nextCall = selectCurrentCall(mergedCalls, allowSettlingCall);
    const previousCallId = currentCall.value?.cid ?? '';
    const nextCallId = nextCall?.cid ?? '';
    const previousPhase = phase.value;

    if (previousCallId === nextCallId) {
      phase.value = resolvePhase(nextCall, currentUserId.value, previousPhase);
      if (nextCall) {
        const mode = getStreamCallMode(nextCall.state.custom?.mode);
        if (mode) {
          pendingMode.value = mode;
        }
      } else if (pendingOperation.value === null) {
        pendingMode.value = null;
      }
      syncDeviceState(nextCall);
      return;
    }

    cleanupCallObservers();
    currentCall.value = nextCall;
    phase.value = resolvePhase(nextCall, currentUserId.value, previousPhase);

    if (!nextCall) {
      lastCallEvent.value = null;
      if (pendingOperation.value === null) {
        pendingMode.value = null;
      }
      syncDeviceState(null);
      return;
    }

    const mode = getStreamCallMode(nextCall.state.custom?.mode);
    if (mode) {
      pendingMode.value = mode;
    }

    console.log('Stream current call attached', nextCall.cid);

    const removeAllEvents = nextCall.on('all', (event) => {
      const streamEvent = event as EventLike;
      console.log('Stream call event', nextCall.cid, streamEvent.type, streamEvent);
      if (isUiRelevantEvent(streamEvent.type)) {
        lastCallEvent.value = streamEvent;
      }
    });
    callCleanup.push(removeAllEvents);

    const callingStateSubscription = nextCall.state.callingState$.subscribe((state) => {
      console.log('Stream calling state', nextCall.cid, state);
      phase.value = resolvePhase(nextCall, currentUserId.value, phase.value);

      if (
        state === CallingState.JOINED &&
        getStreamCallMode(nextCall.state.custom?.mode) === 'video' &&
        !nextCall.camera.enabled
      ) {
        void nextCall.camera.enable().catch((error) => {
          console.log('Stream join-time camera enable failed', error);
        });
      }

      if (state === CallingState.LEFT) {
        const remainingCalls = calls.value.filter((call) => call.cid !== nextCall.cid);
        syncCurrentCall(remainingCalls);
      } else {
        syncDeviceState(nextCall);
      }
    });
    callCleanup.push(() => callingStateSubscription.unsubscribe());

    const participantSubscription = nextCall.state.participants$.subscribe(() => {
      syncDeviceState(nextCall);
    });
    callCleanup.push(() => participantSubscription.unsubscribe());

    const microphoneSubscription = nextCall.microphone.state.status$.subscribe(() => {
      isMuted.value = !nextCall.microphone.enabled;
    });
    callCleanup.push(() => microphoneSubscription.unsubscribe());

    const cameraSubscription = nextCall.camera.state.status$.subscribe(() => {
      isCameraEnabled.value = nextCall.camera.enabled;
      syncDeviceState(nextCall);
    });
    callCleanup.push(() => cameraSubscription.unsubscribe());

    syncDeviceState(nextCall);
  }

  async function fetchToken(slot: 1 | 2, name: string): Promise<StreamTokenPayload> {
    const params = new URLSearchParams({
      name,
      slot: String(slot),
    });

    const response = await withTimeout(
      fetch(`/api/stream-video-token?${params.toString()}`),
      CALL_REQUEST_TIMEOUT_MS,
      'Fetching the Stream token took too long.'
    );
    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as {
        statusMessage?: string;
      } | null;
      throw new Error(payload?.statusMessage ?? 'Failed to fetch Stream video token.');
    }

    return (await response.json()) as StreamTokenPayload;
  }

  async function hydrateCalls(streamClient: StreamVideoClient, userId: string): Promise<void> {
    const response = await withTimeout(
      streamClient.queryCalls({
        filter_conditions: {
          members: { $in: [userId] },
        },
        limit: 10,
        watch: true,
      }),
      CALL_REQUEST_TIMEOUT_MS,
      'Loading existing Stream calls took too long.'
    );

    console.log(
      'Stream watched calls',
      response.calls.map((call) => ({
        cid: call.cid,
        state: call.state.callingState,
      }))
    );

    syncCurrentCall(response.calls);
  }

  async function connectForSlot(slot: 1 | 2, accountName: string): Promise<void> {
    const nextUserId = getStreamUserId(slot);
    const nextPartnerId = getPartnerStreamUserId(slot);
    if (!nextUserId || !nextPartnerId) {
      throw new Error('Stream Video requires a valid chat slot.');
    }

    const publicApiKey =
      runtimeConfig.public.streamApiKey || import.meta.env.VITE_STREAM_API_KEY || '';
    if (!publicApiKey) {
      throw new Error('Missing VITE_STREAM_API_KEY.');
    }

    if (
      client.value &&
      currentUserId.value === nextUserId &&
      connectionLabel.value === 'connected'
    ) {
      return;
    }

    if (connectPromise) {
      return connectPromise;
    }

    connectPromise = (async () => {
      if (disconnectPromise) {
        await disconnectPromise;
      }

      await disconnect();

      connectionLabel.value = 'connecting';
      lastError.value = '';

      const displayName = getStreamDisplayName(accountName, slot);
      const streamClient = new StreamVideoClient({
        apiKey: publicApiKey,
        options: {
          logLevel: 'info',
          rejectCallWhenBusy: true,
        },
      });

      const removeAllClientEvents = streamClient.on('all', (event) => {
        const streamEvent = event as EventLike & { online?: boolean };
        console.log('Stream client event', streamEvent.type, streamEvent);
        if (isUiRelevantEvent(streamEvent.type)) {
          lastClientEvent.value = streamEvent;
        }
        if (streamEvent.type === 'connection.changed') {
          connectionLabel.value = streamEvent.online ? 'connected' : 'disconnected';
        }
      });

      const callsSubscription = streamClient.state.calls$.subscribe((nextCalls) => {
        console.log(
          'Stream calls snapshot',
          nextCalls.map((call) => ({
            cid: call.cid,
            state: call.state.callingState,
          }))
        );
        syncCurrentCall(nextCalls);
      });

      const connectedUserSubscription = streamClient.state.connectedUser$.subscribe((user) => {
        console.log('Stream connected user changed', user?.id ?? 'none');
        connectionLabel.value = user ? 'connected' : 'disconnected';
      });

      clientCleanup = [
        removeAllClientEvents,
        () => callsSubscription.unsubscribe(),
        () => connectedUserSubscription.unsubscribe(),
      ];

      try {
        await withTimeout(
          streamClient.connectUser(
            {
              custom: { slot },
              id: nextUserId,
              name: displayName,
            },
            async () => {
              const payload = await fetchToken(slot, displayName);
              callType.value = payload.callType || 'default';
              return payload.token;
            }
          ),
          CALL_REQUEST_TIMEOUT_MS,
          'Connecting Stream Video took too long.'
        );

        client.value = streamClient;
        currentUserId.value = nextUserId;
        currentUserName.value = displayName;
        partnerUserId.value = nextPartnerId;

        await hydrateCalls(streamClient, nextUserId);
        connectionLabel.value = 'connected';
        console.log('Stream client connected for', nextUserId);
      } catch (error) {
        cleanupClientObservers();
        client.value = null;
        currentUserId.value = '';
        currentUserName.value = '';
        partnerUserId.value = '';
        calls.value = [];
        syncCurrentCall([]);
        connectionLabel.value = 'disconnected';
        lastError.value = toMessage(error);
        phase.value = 'error';
        try {
          await streamClient.disconnectUser();
        } catch {}
        throw error;
      }
    })();

    try {
      await connectPromise;
    } finally {
      connectPromise = null;
    }
  }

  async function disconnect(): Promise<void> {
    if (disconnectPromise) {
      return disconnectPromise;
    }

    disconnectPromise = (async () => {
      cleanupCallObservers();
      cleanupClientObservers();

      const streamClient = client.value;
      client.value = null;
      currentCall.value = null;
      calls.value = [];
      currentUserId.value = '';
      currentUserName.value = '';
      partnerUserId.value = '';
      phase.value = 'idle';
      pendingMode.value = null;
      pendingOperation.value = null;
      connectionLabel.value = 'disconnected';
      lastClientEvent.value = null;
      lastCallEvent.value = null;
      syncDeviceState(null);
      stopMicMeter();
      resetRemoteGoneTimer();

      if (!streamClient) {
        return;
      }

      try {
        await withTimeout(
          streamClient.disconnectUser(),
          CALL_REQUEST_TIMEOUT_MS,
          'Disconnecting Stream Video took too long.'
        );
        console.log('Stream client disconnected');
      } catch (error) {
        console.log('Stream disconnect failed', error);
      }
    })();

    try {
      await disconnectPromise;
    } finally {
      disconnectPromise = null;
    }
  }

  async function runCallOperation<T>(
    operation: CallOperation,
    callback: () => Promise<T>
  ): Promise<T> {
    if (pendingOperation.value) {
      throw new Error(`Call controls are busy: ${formatOperation(pendingOperation.value)}.`);
    }

    pendingOperation.value = operation;
    lastError.value = '';

    try {
      return await callback();
    } catch (error) {
      lastError.value = toMessage(error);
      phase.value = 'error';
      throw error;
    } finally {
      pendingOperation.value = null;

      if (!currentCall.value && phase.value !== 'error') {
        phase.value = 'idle';
        pendingMode.value = null;
      }
    }
  }

  async function startCall(mode: StreamCallMode): Promise<void> {
    const streamClient = client.value;
    if (!streamClient || !currentUserId.value || !partnerUserId.value) {
      throw new Error('Stream client is not connected yet.');
    }

    if (
      currentCall.value &&
      (currentCall.value.ringing || isLiveCallingState(currentCall.value.state.callingState))
    ) {
      throw new Error('A call is already active or still settling.');
    }

    if (phase.value !== 'idle' && phase.value !== 'ended' && phase.value !== 'error') {
      throw new Error(`Cannot start a call while the current phase is "${phase.value}".`);
    }

    const operation: CallOperation = mode === 'voice' ? 'start-voice' : 'start-video';

    // iOS Safari is stricter about media permission timing; request from user action path.
    await ensureMediaPermission(mode);

    await runCallOperation(operation, async () => {
      pendingMode.value = mode;
      phase.value = 'starting';

      const call = streamClient.call(callType.value, createStreamCallId());
      syncCurrentCall([call, ...calls.value]);

      try {
        await withTimeout(
          call.getOrCreate({
            data: {
              custom: { mode },
              members: [{ user_id: currentUserId.value }, { user_id: partnerUserId.value }],
              video: mode === 'video',
            },
            ring: true,
            video: mode === 'video',
          }),
          CALL_REQUEST_TIMEOUT_MS,
          `Starting the ${mode} call took too long.`
        );

        if (mode === 'video' && !call.camera.enabled) {
          await withTimeout(
            call.camera.enable(),
            CALL_REQUEST_TIMEOUT_MS,
            'Enabling camera for the video call took too long.'
          );
        }

        syncCurrentCall([call, ...calls.value]);
        await waitForCallState(
          call,
          [CallingState.RINGING, CallingState.JOINING, CallingState.JOINED],
          CALL_TRANSITION_TIMEOUT_MS,
          `The ${mode} call did not become ready in time.`
        );
        syncCurrentCall([call, ...calls.value]);
      } catch (error) {
        console.log('Stream call start failed', error);
        try {
          await call.leave({
            message: 'start failed cleanup',
            reject: true,
          });
        } catch {}
        syncCurrentCall(calls.value.filter((existingCall) => existingCall.cid !== call.cid));
        throw error;
      }
    });
  }

  async function startVoiceCall(): Promise<void> {
    await startCall('voice');
  }

  async function startVideoCall(): Promise<void> {
    await startCall('video');
  }

  async function acceptCall(): Promise<void> {
    const call = currentCall.value;
    if (!call) {
      throw new Error('There is no current Stream call to accept.');
    }

    // Guard repeated accept actions for the same call instance.
    if (call.state.callingState === CallingState.JOINING) {
      phase.value = 'joining';
      return;
    }

    if (call.state.callingState === CallingState.JOINED) {
      phase.value = 'joined';
      return;
    }

    if (!call.ringing && call.state.callingState !== CallingState.RINGING) {
      throw new Error('This call is no longer ringing.');
    }

    const acceptMode = getStreamCallMode(call.state.custom?.mode) ?? 'voice';
    await ensureMediaPermission(acceptMode);

    await runCallOperation('accept', async () => {
      phase.value = 'joining';
      await withTimeout(call.join(), CALL_REQUEST_TIMEOUT_MS, 'Accepting the call timed out.');

      if (getStreamCallMode(call.state.custom?.mode) === 'video' && !call.camera.enabled) {
        await withTimeout(
          call.camera.enable(),
          CALL_REQUEST_TIMEOUT_MS,
          'Enabling camera for the accepted video call took too long.'
        );
      }

      await waitForCallState(
        call,
        [CallingState.JOINING, CallingState.JOINED],
        CALL_TRANSITION_TIMEOUT_MS,
        'The call did not join in time.'
      );
      syncCurrentCall([call, ...calls.value]);
    });
  }

  async function rejectCall(): Promise<void> {
    const call = currentCall.value;
    if (!call) {
      throw new Error('There is no current Stream call to reject.');
    }

    await runCallOperation('reject', async () => {
      phase.value = 'leaving';
      cleanupCallObservers();
      try {
        await withTimeout(
          call.leave({
            message: call.isCreatedByMe ? 'cancelled by caller' : 'rejected by callee',
            reason: call.isCreatedByMe ? 'cancel' : 'decline',
            reject: true,
          }),
          CALL_REQUEST_TIMEOUT_MS,
          'Rejecting the call timed out.'
        );
      } catch (error) {
        console.log('Stream reject leave failed', error);
      }
      syncCurrentCall(calls.value.filter((existingCall) => existingCall.cid !== call.cid));
    });
  }

  async function leaveCall(): Promise<void> {
    const call = currentCall.value;
    if (!call) {
      return;
    }

    await runCallOperation('leave', async () => {
      phase.value = 'leaving';
      cleanupCallObservers();
      try {
        await withTimeout(
          call.leave({ message: 'left by participant', reject: false }),
          CALL_REQUEST_TIMEOUT_MS,
          'Leaving the call timed out.'
        );
      } catch (error) {
        console.log('Stream leave failed', error);
      }
      syncCurrentCall(calls.value.filter((existingCall) => existingCall.cid !== call.cid));
    });
  }

  async function endCall(): Promise<void> {
    const call = currentCall.value;
    if (!call) {
      return;
    }

    await runCallOperation('end', async () => {
      phase.value = 'leaving';
      cleanupCallObservers();

      if (call.state.callingState === CallingState.RINGING || call.ringing) {
        try {
          await withTimeout(
            call.leave({
              message: call.isCreatedByMe ? 'cancelled by caller' : 'rejected by callee',
              reason: call.isCreatedByMe ? 'cancel' : 'decline',
              reject: true,
            }),
            CALL_REQUEST_TIMEOUT_MS,
            'Ending the ringing call timed out.'
          );
        } catch (error) {
          console.log('Stream ending ringing call failed', error);
        }
      } else {
        try {
          await withTimeout(call.endCall(), CALL_REQUEST_TIMEOUT_MS, 'Ending the call timed out.');
        } catch (error) {
          console.log('Stream endCall failed, leaving locally instead', error);
          try {
            await withTimeout(
              call.leave({ message: 'fallback leave after endCall failure', reject: false }),
              CALL_REQUEST_TIMEOUT_MS,
              'Fallback leave after ending the call also timed out.'
            );
          } catch (fallbackError) {
            console.log('Stream fallback leave failed', fallbackError);
          }
        }
      }
      syncCurrentCall(calls.value.filter((existingCall) => existingCall.cid !== call.cid));
    });
  }

  async function toggleMute(): Promise<void> {
    const call = currentCall.value;
    if (!call || phase.value !== 'joined') {
      throw new Error('There is no active Stream call.');
    }

    await runCallOperation('toggle-mute', async () => {
      await withTimeout(
        call.microphone.toggle(),
        CALL_REQUEST_TIMEOUT_MS,
        'Updating the microphone timed out.'
      );
      isMuted.value = !call.microphone.enabled;
    });
  }

  async function toggleCamera(): Promise<void> {
    const call = currentCall.value;
    if (!call || phase.value !== 'joined') {
      throw new Error('There is no active Stream call.');
    }

    await runCallOperation('toggle-camera', async () => {
      await withTimeout(
        call.camera.toggle(),
        CALL_REQUEST_TIMEOUT_MS,
        'Updating the camera timed out.'
      );
      isCameraEnabled.value = call.camera.enabled;
      syncDeviceState(call);
    });
  }

  const currentMode = computed<StreamCallMode | null>(() => {
    return getStreamCallMode(currentCall.value?.state.custom?.mode) ?? pendingMode.value;
  });

  const isBusy = computed(
    () =>
      phase.value === 'starting' ||
      phase.value === 'ringing-incoming' ||
      phase.value === 'ringing-outgoing' ||
      phase.value === 'joining' ||
      phase.value === 'joined' ||
      phase.value === 'leaving'
  );

  const isActionLocked = computed(() => pendingOperation.value !== null);
  const pendingOperationLabel = computed(() => formatOperation(pendingOperation.value));
  const isConnected = computed(() => connectionLabel.value === 'connected');

  return {
    acceptCall,
    calls,
    client,
    connectForSlot,
    connectionLabel,
    currentCall,
    currentMode,
    currentUserId,
    currentUserName,
    disconnect,
    endCall,
    hasRemoteParticipant,
    hasRemoteVideo,
    isActionLocked,
    isBusy,
    isCameraEnabled,
    isConnected,
    isMuted,
    lastCallEvent,
    lastClientEvent,
    lastError,
    leaveCall,
    pendingOperation,
    pendingOperationLabel,
    phase,
    micLevel,
    rejectCall,
    startVideoCall,
    startVoiceCall,
    toggleCamera,
    toggleMute,
  };
}
