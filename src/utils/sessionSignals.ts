interface SessionSignal {
  subscribe: (handler: () => void) => () => void;
  notify: () => void;
}

export const createSessionSignal = (): SessionSignal => {
  const handlers = new Set<() => void>();
  return {
    subscribe: (handler) => {
      handlers.add(handler);
      return () => {
        handlers.delete(handler);
      };
    },
    notify: () => {
      handlers.forEach((handler) => handler());
    },
  };
};

const sessionReset = createSessionSignal();
export const onSessionReset = sessionReset.subscribe;
export const resetSessionCaches = sessionReset.notify;

const authCleared = createSessionSignal();
export const onAuthCleared = authCleared.subscribe;
export const emitAuthCleared = authCleared.notify;
