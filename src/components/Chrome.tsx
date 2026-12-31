import { useEffect } from 'react';
import { portfolio } from '../data/portfolio';

const GLASS = '.card, .btn, blockquote, .row, .go';

/**
 * Page chrome: the opening loader, the two red scroll rails, the scroll
 * progress custom property (`--p`) and the pointer light that follows the
 * cursor across glass surfaces (`--x` / `--y`).
 */
export function Chrome() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const setProgress = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty('--p', String(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(setProgress);
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const target = e.target instanceof Element ? e.target.closest<HTMLElement>(GLASS) : null;
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty('--x', `${Math.round(e.clientX - r.left)}px`);
      target.style.setProperty('--y', `${Math.round(e.clientY - r.top)}px`);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    document.addEventListener('pointermove', onPointer, { passive: true });
    setProgress();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('pointermove', onPointer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div id="loader" aria-hidden="true">
        <b>{portfolio.monogram}</b>
      </div>
      <div className="rail rail-l" aria-hidden="true" />
      <div className="rail rail-r" aria-hidden="true" />
    </>
  );
}
