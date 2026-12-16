import { useSyncExternalStore } from "react";

// The phone/tablet layout (spine stack, tab bar, galea strip). Keep in sync with the CSS breakpoint.
export const PHONE = "(max-width: 960px)";

// True while the media query matches; re-renders when it flips.
export function useMedia(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
  );
}
