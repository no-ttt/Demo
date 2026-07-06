import { useEffect } from 'react';

/** Re-runs Lucide's icon hydration on every render, and wires the
 * IntersectionObserver that drives the [data-reveal] scroll-in animation
 * used across the marketing site. */
export function useRevealAndIcons(deps = []) {
  useEffect(() => {
    window.lucide && window.lucide.createIcons();
  });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in'); });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
