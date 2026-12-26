import { useSyncExternalStore } from 'react';

/** Matches everything below Tailwind's `md` breakpoint. */
const QUERY = '(max-width: 767.98px)';

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

export const useIsMobile = (): boolean =>
  useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches);
