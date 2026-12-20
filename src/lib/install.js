import { useSyncExternalStore } from 'react';

// The browser may fire this before React has mounted, so it is caught here.
let promptEvent = null;
const listeners = new Set();
const set = (event) => {
  promptEvent = event;
  listeners.forEach((notify) => notify());
};

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    set(event);
  });
  window.addEventListener('appinstalled', () => set(null));
}

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

/** Returns a function that opens the install prompt, or null when it is unavailable. */
export const useInstall = () => {
  const event = useSyncExternalStore(subscribe, () => promptEvent, () => null);
  if (!event) return null;
  return async () => {
    event.prompt();
    await event.userChoice;
    set(null);
  };
};
