import { useEffect, useRef } from 'react';
import { portfolio } from '../data/portfolio';

const GLASS = '.card, .btn, blockquote, .row, .go';

/**
 * Page chrome: the opening loader, the two red scroll rails, the slow red
 * glows behind the glass, and the pointer light that follows the cursor across
 * glass surfaces (`--x` / `--y`).
 *
 * Scroll progress is written straight to the two rails and the glow layer as
 * transforms instead of a `--p` custom property on `:root`: changing a root
 * variable invalidates styles for the whole document on every scroll frame.
 */
export function Chrome() {
  const glowRef = useRef<HTMLDivElement>(null);
  const railLRef = useRef<HTMLDivElement>(null);
  const railRRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const railL = railLRef.current;
    const railR = railRRef.current;
    let frame = 0;

    const setProgress = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (glow) glow.style.transform = `translate3d(0, ${(-18 * p).toFixed(2)}%, 0)`;
      if (railL) railL.style.transform = `scaleY(${p.toFixed(4)})`;
      if (railR) railR.style.transform = `scaleY(${p.toFixed(4)})`;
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
      <div ref={glowRef} className="bg-glow" aria-hidden="true" />
      <div id="loader" aria-hidden="true">
        <b>{portfolio.monogram}</b>
      </div>
      <div ref={railLRef} className="rail rail-l" aria-hidden="true" />
      <div ref={railRRef} className="rail rail-r" aria-hidden="true" />
    </>
  );
}
