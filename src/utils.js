export const EASE = [0.16, 1, 0.3, 1];

// Standard "fade up on scroll into view" motion props, reused across sections.
export function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 34 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.8, delay, ease: EASE },
  };
}
