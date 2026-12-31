import { useEffect, useRef, useState } from 'react';
import { portfolio } from '../data/portfolio';

/**
 * Plays the locked-off studio portrait video with:
 * - Center crop (x: 27.5%..72.5%) removing the bottom-right watermark
 * - Edge-seeded neutral-gray background removal (protecting the white shirt)
 * - Performance optimized: pauses automatically when scrolled off-screen, caps
 *   matting at ~24fps cinema cadence, and yields to the opening MK loader.
 */
export function HeroVideo({ src, poster }: { src: string; poster?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !video || !canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let mw = 0;
    let mh = 0;
    let isBg = new Uint8Array(0);
    let choked = new Uint8Array(0);
    let queue = new Int32Array(0);
    let raf = 0;
    let disposed = false;
    let inView = true;
    let lastDraw = 0;
    const FRAME_INTERVAL = 1000 / 24; // smooth 24fps cinema cadence, saves ~60% CPU

    // Pause video & canvas matting completely when hero is scrolled out of view
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        inView = visible;
        if (visible) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.01 }
    );
    io.observe(wrap);

    const render = (now: number) => {
      if (disposed) return;
      raf = requestAnimationFrame(render);

      if (!inView || video.readyState < 2 || !video.videoWidth || !video.videoHeight) return;
      if (now - lastDraw < FRAME_INTERVAL) return;
      lastDraw = now;

      const vw = video.videoWidth;
      const vh = video.videoHeight;
      const sx = Math.round(vw * 0.275);
      const sw = Math.round(vw * 0.45);
      const sy = Math.round(vh * 0.02);
      const sh = vh - sy;

      // 540px working height keeps portrait razor-sharp while running ~2x faster than 760px
      const targetH = Math.min(sh, 540);
      const targetW = Math.round((sw / sh) * targetH);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      if (mw !== targetW || mh !== targetH) {
        mw = targetW;
        mh = targetH;
        isBg = new Uint8Array(mw * mh);
        choked = new Uint8Array(mw * mh);
        queue = new Int32Array(mw * mh);
      }

      ctx.drawImage(video, sx, sy, sw, sh, 0, 0, mw, mh);
      const img = ctx.getImageData(0, 0, mw, mh);
      const d = img.data;

      const tr = (mw - 1) * 4;
      const bgR = (d[0] + d[tr]) * 0.5;
      const bgG = (d[1] + d[tr + 1]) * 0.5;
      const bgB = (d[2] + d[tr + 2]) * 0.5;

      isBg.fill(0);
      let head = 0;
      let tail = 0;

      const matchesBg = (idx: number) => {
        const r = d[idx];
        const g = d[idx + 1];
        const b = d[idx + 2];
        const dr = r - bgR;
        const dg = g - bgG;
        const db = b - bgB;
        const distSq = dr * dr + dg * dg + db * db;
        const mx = r > g ? (r > b ? r : b) : g > b ? g : b;
        const mn = r < g ? (r < b ? r : b) : g < b ? g : b;
        return distSq <= 2200 && mx - mn <= 26;
      };

      const seed = (p: number) => {
        if (isBg[p] === 0 && matchesBg(p * 4)) {
          isBg[p] = 1;
          queue[tail++] = p;
        }
      };

      for (let x = 0; x < mw; x++) seed(x);
      for (let y = 0; y < mh; y++) {
        seed(y * mw);
        seed(y * mw + mw - 1);
      }
      const nyStart = Math.round(mh * 0.34);
      const nyEnd = Math.round(mh * 0.54);
      const lxEnd = Math.round(mw * 0.42);
      const rxStart = Math.round(mw * 0.58);
      for (let y = nyStart; y <= nyEnd; y++) {
        const row = y * mw;
        for (let x = 0; x <= lxEnd; x++) seed(row + x);
        for (let x = rxStart; x < mw; x++) seed(row + x);
      }

      while (head < tail) {
        const p = queue[head++];
        const x = p % mw;
        const y = (p - x) / mw;
        if (x > 0) {
          const n = p - 1;
          if (isBg[n] === 0 && matchesBg(n * 4)) {
            isBg[n] = 1;
            queue[tail++] = n;
          }
        }
        if (x < mw - 1) {
          const n = p + 1;
          if (isBg[n] === 0 && matchesBg(n * 4)) {
            isBg[n] = 1;
            queue[tail++] = n;
          }
        }
        if (y > 0) {
          const n = p - mw;
          if (isBg[n] === 0 && matchesBg(n * 4)) {
            isBg[n] = 1;
            queue[tail++] = n;
          }
        }
        if (y < mh - 1) {
          const n = p + mw;
          if (isBg[n] === 0 && matchesBg(n * 4)) {
            isBg[n] = 1;
            queue[tail++] = n;
          }
        }
      }

      choked.set(isBg);
      for (let y = 1; y < mh - 1; y++) {
        const row = y * mw;
        for (let x = 1; x < mw - 1; x++) {
          const p = row + x;
          if (isBg[p] === 0) {
            if (
              isBg[p - 1] === 1 ||
              isBg[p + 1] === 1 ||
              isBg[p - mw] === 1 ||
              isBg[p + mw] === 1
            ) {
              choked[p] = 1;
            }
          }
        }
      }
      isBg.set(choked);

      for (let y = 0; y < mh; y++) {
        const row = y * mw;
        for (let x = 0; x < mw; x++) {
          const p = row + x;
          const idx = p * 4;
          if (isBg[p] === 1) {
            d[idx + 3] = 0;
          } else {
            const edge1 =
              (x > 0 && isBg[p - 1] === 1) ||
              (x < mw - 1 && isBg[p + 1] === 1) ||
              (y > 0 && isBg[p - mw] === 1) ||
              (y < mh - 1 && isBg[p + mw] === 1);
            if (edge1) {
              const r = d[idx];
              const g = d[idx + 1];
              const b = d[idx + 2];
              const lum = 0.299 * r + 0.587 * g + 0.114 * b;
              const mx = r > g ? (r > b ? r : b) : g > b ? g : b;
              const mn = r < g ? (r < b ? r : b) : g < b ? g : b;
              if (lum > 68 && mx - mn < 28) {
                const a = Math.max(0, Math.min(1, (150 - lum) / 82));
                d[idx + 3] = Math.round(a * 255);
                d[idx] = Math.round(r * a * 0.45);
                d[idx + 1] = Math.round(g * a * 0.45);
                d[idx + 2] = Math.round(b * a * 0.45);
              } else {
                d[idx + 3] = 200;
              }
            }
          }
        }
      }

      ctx.putImageData(img, 0, 0);
      if (!ready) setReady(true);
    };

    // Delay video decode slightly so the 1.7s opening MK loader runs at a locked 60fps
    const bootTimer = window.setTimeout(() => {
      if (disposed) return;
      video.play().catch(() => {});
      raf = requestAnimationFrame(render);
    }, 900);

    return () => {
      disposed = true;
      window.clearTimeout(bootTimer);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  return (
    <div ref={wrapRef} className="hero-portrait-wrap">
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="hero-video-hidden"
      />
      {poster && !ready && (
        <img
          className="hero-portrait-base"
          src={poster}
          alt={`${portfolio.firstName} ${portfolio.lastName}`}
        />
      )}
      <canvas
        ref={canvasRef}
        className="hero-portrait-canvas"
        aria-label={`${portfolio.firstName} ${portfolio.lastName}`}
        style={{ opacity: ready ? 1 : 0 }}
      />
    </div>
  );
}
