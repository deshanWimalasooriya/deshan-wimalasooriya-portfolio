import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function getScrollBehavior() {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ) {
    return 'auto';
  }
  return 'smooth';
}

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const behavior = getScrollBehavior();

    if (hash) {
      const targetId = hash.replace('#', '');
      const attemptScroll = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior, block: 'start' });
          return true;
        }
        return false;
      };

      if (attemptScroll()) {
        return;
      }

      // Wait for AnimatePresence mode="wait" exit transition (200ms) before target mounts
      let attempts = 0;
      const maxAttempts = 20;
      const intervalId = setInterval(() => {
        attempts += 1;
        if (attemptScroll() || attempts >= maxAttempts) {
          clearInterval(intervalId);
        }
      }, 50);

      return () => clearInterval(intervalId);
    }

    window.scrollTo({ top: 0, behavior });
  }, [pathname, hash]);

  return null;
}
