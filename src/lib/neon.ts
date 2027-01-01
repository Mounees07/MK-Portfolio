/* Neon outline animation ported from the reference portfolio (js/neon.js):
   a light runs round each letter, the letter flashes and fills, a shine sweeps
   the word, the red dims away and it all starts again while the word is on
   screen. The letter outlines are the real Anton glyphs, so the canvas matches
   the fallback text exactly. Without motion (or before JS starts) the normal
   CSS text stays. */
import { useEffect, type RefObject } from 'react';

const UPM = 2048;
const BASE = 0.98358; // font units per em, baseline position in the line box

const GLYPHS: Record<string, [number, string[]]> = {
  P: [
    967,
    [
      'M78 0V1760H543Q689 1760 774 1695Q860 1630 897 1510Q934 1390 934 1224Q934 1064 903 946Q872 827 792 762Q713 697 567 697H424V0Z',
      'M424 1013H444Q542 1013 564 1068Q586 1123 586 1230Q586 1330 564 1384Q543 1439 463 1439H424Z',
    ],
  ],
  O: [
    996,
    [
      'M498 -16Q287 -16 176 112Q64 239 64 480V1316Q64 1542 174 1659Q285 1776 498 1776Q711 1776 822 1659Q932 1542 932 1316V480Q932 239 820 112Q709 -16 498 -16Z',
      'M501 308Q581 308 581 463V1322Q581 1452 503 1452Q415 1452 415 1319V461Q415 379 435 344Q455 308 501 308Z',
    ],
  ],
  R: [
    976,
    [
      'M78 0V1760H618Q753 1760 822 1698Q891 1637 914 1526Q938 1416 938 1267Q938 1123 902 1037Q865 951 764 918Q847 901 880 836Q914 770 914 666V0H567V689Q567 766 536 784Q504 803 434 803V0Z',
      'M436 1108H521Q594 1108 594 1267Q594 1370 578 1402Q562 1434 518 1434H436Z',
    ],
  ],
  T: [810, ['M229 0V1422H20V1760H790V1422H581V0Z']],
  F: [817, ['M78 0V1760H782V1417H432V1137H764V798H432V0Z']],
  L: [814, ['M78 0V1760H430V300H792V0Z']],
  I: [464, ['M62 0V1760H402V0Z']],
  A: [
    994,
    [
      'M30 0 200 1760H797L964 0H631L606 284H394L372 0Z',
      'M419 565H579L502 1460H486Z',
    ],
  ],
  N: [1020, ['M78 0V1760H440L602 917V1760H942V0H598L422 880V0Z']],
  K: [967, ['M78 0V1760H426V1055L590 1760H944L747 954L985 0H620L428 852V0Z']],
  E: [843, ['M78 0V1760H782V1420H436V1077H768V746H436V343H805V0Z']],
  U: [
    970,
    [
      'M485 -16Q265 -16 161 108Q57 231 57 471V1760H399V485Q399 441 404 400Q409 360 427 334Q445 308 485 308Q526 308 544 334Q562 359 566 400Q571 441 571 485V1760H913V471Q913 231 809 108Q705 -16 485 -16Z',
    ],
  ],
  M: [
    1528,
    [
      'M78 0L78 1760L614 1760L762 687L909 1760L1450 1760L1450 0L1128 0L1128 1268L926 0L610 0L396 1268L396 0Z',
    ],
  ],
  S: [
    945,
    [
      'M496 -16Q255 -16 148.5 104Q42 224 42 486L42 658L390 658L390 438Q390 377 408.5 342.5Q427 308 473 308Q521 308 539.5 336Q558 364 558 428Q558 509 542 563.5Q526 618 486.5 667.5Q447 717 377 783L219 933Q42 1100 42 1315Q42 1540 146.5 1658Q251 1776 449 1776Q691 1776 792.5 1647Q894 1518 894 1255L536 1255L536 1376Q536 1412 515.5 1432Q495 1452 460 1452Q418 1452 398.5 1428.5Q379 1405 379 1368Q379 1331 399 1288Q419 1245 478 1189L681 994Q742 936 793 871.5Q844 807 875 721.5Q906 636 906 513Q906 265 814.5 124.5Q723 -16 496 -16Z',
    ],
  ],
  ' ': [480, []],
};

// one round, in seconds: letters start one by one over SPREAD and are done by
// DRAWN, the shine runs from SWEEP_AT, the red dims from DIM_AT, then again.
const SPREAD = 2;
const DRAWN = 3.6;
const SWEEP_AT = 4.7;
const SWEEP = 1.15;
const DIM_AT = 6.8;
const DIM = 0.8;
const DIM_SPREAD = 0.48;
const ROUND = 8.1;
const EMBER = 0.1; // how much red stays between rounds, so the word never vanishes

const PAD = 0.3;
const HOT: [number, number][] = [
  [95, 0.05],
  [52, 0.09],
  [26, 0.2],
  [12, 0.5],
]; // glow: line width (thousandths of an em), strength

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => {
  v = clamp(v);
  return v * v * (3 - 2 * v);
};
const out = (v: number) => 1 - (1 - clamp(v)) ** 2.2;
const U = (v: number) => (v * UPM) / 1000;

interface GlyphLine {
  p: Path2D;
  el: SVGPathElement;
  len: number;
  pts?: Float32Array; // sampled outline points, so flaring never touches SVG geometry per frame
}
interface GlyphLetter {
  x: number;
  adv: number;
  fill: Path2D;
  lines: GlyphLine[];
}

/**
 * Attaches the reference neon canvas to a word (hero title or footer name).
 * `hollow` lights only the outline lines and loops faster, as the footer does.
 */
export function useNeon(ref: RefObject<HTMLElement>, text: string, hollow = false) {
  useEffect(() => {
    const word = ref.current;
    if (!word) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!document.documentElement.classList.contains('js')) return;

    const cv = document.createElement('canvas');
    const g = cv.getContext('2d');
    if (!g) return;

    const letters: GlyphLetter[] = [];
    let X = 0;
    for (const ch of text) {
      const glyph = GLYPHS[ch] ?? GLYPHS[' '];
      const [adv, parts] = glyph;
      if (!parts.length) {
        X += adv;
        continue;
      }
      const fill = new Path2D();
      const lines: GlyphLine[] = [];
      for (const d of parts) {
        const el = document.createElementNS('http://www.w3.org/2000/svg', 'path') as SVGPathElement;
        el.setAttribute('d', d);
        const p = new Path2D(d);
        fill.addPath(p);
        lines.push({ p, el, len: el.getTotalLength() });
      }
      letters.push({ x: X, adv, fill, lines });
      X += adv;
    }
    const STEP = SPREAD / Math.max(1, letters.length - 1);
    const DIM_STEP = DIM_SPREAD / Math.max(1, letters.length - 1);
    const round = hollow ? DIM_AT : ROUND;
    const drop = hollow ? 0.015 : 0; // hollow's line box is 1.15 high, not 1.12

    word.append(cv);
    word.classList.add('neon');

    let em = 0;
    let k = 1;
    let thick = 1;

    const size = () => {
      em = parseFloat(getComputedStyle(word).fontSize);
      thick = Math.max(1, 95 / em); // small letters keep a visible line
      const w = (X / UPM) * em + 2 * PAD * em;
      const h = (1.12 + 2 * PAD) * em;
      k = Math.min(window.devicePixelRatio || 1, 2, 1800 / w);
      cv.width = Math.round(w * k);
      cv.height = Math.round(h * k);
      cv.style.cssText = `width:${w}px;height:${h}px;left:${(word.clientWidth - w) / 2}px;top:${-PAD * em}px`;
    };

    // origin at a letter's baseline, y up, in font units
    const base = (x: number) => {
      const s = (em * k) / UPM;
      g.setTransform(s, 0, 0, -s, PAD * em * k + x * s, (PAD + BASE + drop) * em * k);
    };

    // additive strokes read as light, without costly blur
    const neon = (path: Path2D) => {
      g.globalCompositeOperation = 'lighter';
      g.lineCap = g.lineJoin = 'round';
      for (const [w, s] of HOT) {
        g.globalAlpha = s;
        g.lineWidth = U(w) * thick;
        g.strokeStyle = '#ff3526';
        g.stroke(path);
      }
      g.globalAlpha = 1;
      g.lineWidth = U(5) * thick;
      g.strokeStyle = '#ffe3da';
      g.stroke(path);
    };

    const SAMPLES = 48;
    const pointAt = (c: GlyphLine, at: number) => {
      if (!c.pts) {
        const pts = new Float32Array(SAMPLES * 2);
        for (let i = 0; i < SAMPLES; i++) {
          const q = c.el.getPointAtLength((i / (SAMPLES - 1)) * c.len);
          pts[i * 2] = q.x;
          pts[i * 2 + 1] = q.y;
        }
        c.pts = pts;
      }
      const f = (Math.max(0, Math.min(c.len, at)) / c.len) * (SAMPLES - 1);
      const i = Math.min(SAMPLES - 2, Math.floor(f));
      const r = f - i;
      const a = i * 2;
      return {
        x: c.pts[a] + (c.pts[a + 2] - c.pts[a]) * r,
        y: c.pts[a + 1] + (c.pts[a + 3] - c.pts[a + 1]) * r,
      };
    };

    // thin cross of light at the running tip
    const flare = (q: { x: number; y: number }, a: number) => {
      if (a <= 0) return;
      for (const [dx, dy, l] of [
        [0, 1, 260],
        [1, 0, 150],
      ]) {
        const L = U(l);
        const G = g.createLinearGradient(q.x - dx * L, q.y - dy * L, q.x + dx * L, q.y + dy * L);
        G.addColorStop(0, '#ff352600');
        G.addColorStop(0.5, '#ff9a86');
        G.addColorStop(1, '#ff352600');
        g.globalAlpha = a * 0.75;
        g.fillStyle = G;
        g.fillRect(q.x - (dx ? L : U(3)), q.y - (dy ? L : U(3)), dx ? 2 * L : U(6), dy ? 2 * L : U(6));
      }
    };

    let start = 0;
    let seen = false;
    let still = false;

    const paint = (t: number, first: boolean) => {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
      g.clearRect(0, 0, cv.width, cv.height);
      base(0);
      const top = UPM * 0.87;
      const red = g.createLinearGradient(0, top, 0, 0);
      red.addColorStop(0, '#ff3a2b');
      red.addColorStop(0.45, '#d3161a');
      red.addColorStop(1, '#43070b');
      letters.forEach((L, i) => {
        const u = t - i * STEP;
        const dim = 1 - ease((t - DIM_AT - i * DIM_STEP) / DIM);
        const low = first && t < DIM_AT ? 0 : EMBER;
        if (u <= 0 && (!low || hollow)) return;
        base(L.x);
        if (!hollow) {
          g.globalCompositeOperation = 'source-over';
          g.globalAlpha = low + (1 - low) * ease((u - 0.22) / 0.6) * dim;
          g.fillStyle = red;
          g.fill(L.fill);
          if (u <= 0) return;
          const flash = ease((u - 0.15) / 0.3) * (1 - ease((u - 0.5) / 0.55));
          if (flash > 0) {
            // diagonal glint while it fills
            const y = top * (1.2 - 1.4 * clamp((u - 0.15) / 0.9));
            const G = g.createLinearGradient(0, y + UPM * 0.4, L.adv * 0.5, y - UPM * 0.4);
            G.addColorStop(0, '#ff6a5000');
            G.addColorStop(0.5, '#ffd9cc');
            G.addColorStop(1, '#ff6a5000');
            g.globalCompositeOperation = 'lighter';
            g.globalAlpha = flash * 0.75;
            g.fillStyle = G;
            g.fill(L.fill);
          }
        }
        L.lines.forEach((c, j) => {
          // the lit part of the outline: its head runs ahead, its tail catches up
          const v = u - j * 0.18;
          const head = out(v / 1.05) * 1.2;
          const tail = ease((v - 0.3) / 1.0) * 1.2;
          const seg = head - tail;
          if (v <= 0 || seg < 0.004) return;
          g.setLineDash([Math.min(seg, 1) * c.len, Math.max(0, 1 - seg) * c.len]);
          g.lineDashOffset = -(tail + j * 0.5) * c.len;
          neon(c.p);
          g.setLineDash([]);
          const glow = 1 - ease((v - 0.8) / 0.5);
          if (glow > 0) {
            flare(pointAt(c, ((((head + j * 0.5) % 1) * c.len + c.len) % c.len)), glow);
          }
        });
      });
      const s = (t - SWEEP_AT) / SWEEP;
      if (s >= 0 && s < 1) {
        // the shine
        const x = -UPM * 0.7 + s * (X + UPM * 1.4);
        const R = UPM * 0.42;
        g.globalCompositeOperation = 'lighter';
        g.lineJoin = 'round';
        for (const L of letters) {
          if (L.x > x + R || L.x + L.adv < x - R) continue; // only the letters under the light
          base(L.x);
          const c = x - L.x;
          const G = g.createLinearGradient(c - R, UPM * 0.1, c + R, -UPM * 0.1);
          G.addColorStop(0, '#ff4a3600');
          G.addColorStop(0.38, '#ff7a62');
          G.addColorStop(0.55, '#ffe9e0');
          G.addColorStop(0.7, '#ff7a62');
          G.addColorStop(1, '#ff4a3600');
          g.fillStyle = g.strokeStyle = G;
          for (const [w, a] of HOT) {
            g.globalAlpha = a * 0.55;
            g.lineWidth = U(w) * thick;
            g.stroke(L.fill);
          }
          if (!hollow) {
            g.globalAlpha = 0.5;
            g.fill(L.fill);
          }
          g.globalAlpha = 0.9;
          g.lineWidth = U(4) * thick;
          g.stroke(L.fill);
        }
      }
    };

    size();
    // The word is shrink-wrapped around the spans; re-measure once Anton has
    // loaded so the canvas lines up with the real glyph widths.
    let disposed = false;
    document.fonts?.ready.then(() => {
      if (disposed) return;
      size();
      still = false;
    });
    const onResize = () => {
      size();
      still = false;
    };
    window.addEventListener('resize', onResize);

    const ready = () =>
      hollow
        ? word.getBoundingClientRect().top < window.innerHeight - word.offsetHeight * 0.4
        : word.classList.contains('built');

    const io = new IntersectionObserver((entries) => {
      seen = !!entries[entries.length - 1]?.isIntersecting;
    });
    io.observe(word);

    let raf = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!now) return;
      if (!start) {
        if (seen && ready()) start = now;
        else return;
      }
      if (!seen) return;
      const all = (now - start) / 1000;
      const t = all % round;
      const busy =
        t < DRAWN ||
        (t >= SWEEP_AT && t < SWEEP_AT + SWEEP + 0.05) ||
        t >= DIM_AT;
      if (!busy && still) return; // the word is at rest, so nothing is redrawn
      still = !busy;
      paint(t, all < round);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      cv.remove();
      word.classList.remove('neon');
    };
  }, [ref, text, hollow]);
}
