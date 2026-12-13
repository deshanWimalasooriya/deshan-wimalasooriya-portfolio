export const EASE_OUT = [0.22, 1, 0.36, 1];

export const PAGE_TRANSITION = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.2, ease: EASE_OUT },
  },
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
};

export function createRevealProps(index = 0) {
  return {
    initial: { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: VIEWPORT_CONFIG,
    transition: {
      duration: 0.38,
      delay: Math.min(index * 0.05, 0.25),
      ease: EASE_OUT,
    },
  };
}
