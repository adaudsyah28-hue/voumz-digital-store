import { useEffect } from 'react';

/**
 * Unified scroll engine:
 * - Single IntersectionObserver for [data-reveal] (opacity + translateY only, zero blur).
 * - Single passive scroll listener + requestAnimationFrame updating the top progress bar.
 */
export function useScrollEngine() {
  useEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. One-shot IntersectionObserver for scroll-reveal sections
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    let observer: IntersectionObserver | null = null;

    if (targets.length > 0) {
      if (prefersReduced || typeof IntersectionObserver === 'undefined') {
        targets.forEach((el) => el.classList.add('is-visible'));
      } else {
        observer = new IntersectionObserver(
          (entries, obs) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
              }
            }
          },
          {
            threshold: 0.06,
            rootMargin: '0px 0px -20px 0px',
          }
        );
        targets.forEach((el) => observer?.observe(el));
      }
    }

    // 2. Single rAF-throttled passive scroll listener for top reading progress bar
    const progressEl = document.getElementById('scroll-progress-fill');
    let rafId = 0;

    const syncProgress = () => {
      rafId = 0;
      if (!progressEl) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;
      progressEl.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncProgress);
      }
    };

    if (progressEl) {
      syncProgress();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
    }

    return () => {
      observer?.disconnect();
      if (progressEl) {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);
}

/**
 * Throttled rAF cursor spotlight (--x, --y) for desktop fine pointers only.
 * Completely disabled on touch screens and reduced-motion devices to avoid overhead.
 */
export function useCardSpotlight() {
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    let rafId = 0;
    let pendingCard: HTMLElement | null = null;
    let clientX = 0;
    let clientY = 0;

    const applySpotlight = () => {
      rafId = 0;
      if (!pendingCard) return;
      const rect = pendingCard.getBoundingClientRect();
      pendingCard.style.setProperty('--x', `${Math.round(clientX - rect.left)}px`);
      pendingCard.style.setProperty('--y', `${Math.round(clientY - rect.top)}px`);
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const card = target.closest('.card') as HTMLElement | null;
      if (!card) return;

      pendingCard = card;
      clientX = e.clientX;
      clientY = e.clientY;

      if (!rafId) {
        rafId = window.requestAnimationFrame(applySpotlight);
      }
    };

    document.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', handleMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);
}
