/* Colourful cursors ("agents") that fly around the page, frame elements as
   they scroll into view and gather into a sphere at the contact section. */
import { useEffect, useRef } from 'react';

type FrameKind = 'Heading' | 'Text' | 'Frame' | 'Card' | 'Image' | 'Button';

interface Task {
  el: HTMLElement;
  kind: FrameKind;
  step: number;
  t: number;
  p: number;
  fade: number;
  a: Agent;
  done?: boolean;
  tx?: number;
  ty?: number;
}

interface Agent {
  i: number;
  name: string;
  c: string;
  x: number;
  y: number;
  px: number;
  py: number;
  ang: number;
  alpha: number;
  s: number;
  g: [number, number, number];
  orb: number;
  ph: number;
  task: Task | null;
  until: number;
  tx: number;
  ty: number;
  say: string;
}

const COL = ['#ffd21f', '#ff3d8b', '#3d8bff', '#35e06a', '#9b5cff', '#ff7a1f', '#2fe3e8', '#ff4050', '#c8f527', '#ffa51f'];
const BUSY = ['laying out', 'placing', 'styling', 'adding content', 'filling in', 'tweaking'];
const TAU = Math.PI * 2;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(a: T[]) => a[(Math.random() * a.length) | 0];
const ease = (p: number) => 1 - (1 - p) ** 3;

function countUp(el: HTMLElement) {
  const raw = el.dataset.count;
  if (!raw) return;
  const end = parseFloat(raw);
  const dec = (raw.split('.')[1] || '').length;
  const suffix = el.dataset.suffix || '';
  const t0 = performance.now();
  const step = (t: number) => {
    const p = Math.min(1, Math.max(0, t - t0) / 1300);
    const v = end * (1 - (1 - p) ** 3);
    el.textContent = v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function startAgents(canvas: HTMLCanvasElement, names: string[]) {
  const g = canvas.getContext('2d');
  if (!g) return () => {};

  const root = document.documentElement;
  const loader = document.getElementById('loader');
  const globe = document.getElementById('globe');
  const word = document.querySelector<HTMLElement>('.word');

  let W = 0;
  let H = 0;
  let small = false;

  const size = () => {
    const d = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;
    small = W < 700;
    canvas.width = Math.round(W * d);
    canvas.height = Math.round(H * d);
    g.setTransform(d, 0, 0, d, 0, 0);
  };
  size();

  // soft glows behind spinning cursors, one per colour
  const glow: Record<string, HTMLCanvasElement> = {};
  for (const c of COL) {
    const k = document.createElement('canvas');
    k.width = k.height = 48;
    const x = k.getContext('2d');
    if (x) {
      const r = x.createRadialGradient(24, 24, 0, 24, 24, 24);
      r.addColorStop(0, c + '88');
      r.addColorStop(1, c + '00');
      x.fillStyle = r;
      x.fillRect(0, 0, 48, 48);
    }
    glow[c] = k;
  }

  const TOTAL = small ? 34 : 54;
  const agents: Agent[] = Array.from({ length: TOTAL }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / TOTAL;
    const a = i * 2.39996;
    const r = Math.sqrt(1 - y * y);
    return {
      i,
      name: names[i] || '',
      c: COL[i % COL.length],
      x: W / 2,
      y: H / 2,
      px: 0,
      py: 0,
      ang: rnd(0, TAU),
      alpha: 1,
      s: i < names.length ? 1 : rnd(0.55, 0.85),
      g: [Math.cos(a) * r, y, Math.sin(a) * r],
      orb: rnd(0.7, 1.35),
      ph: rnd(0, TAU),
      task: null,
      until: 0,
      tx: 0,
      ty: 0,
      say: '',
    };
  });
  const named = agents.filter((a) => a.name);
  let mode: 'burst' | 'work' = 'burst';
  let queue: { el: HTMLElement; at: number }[] = [];
  const mouse = { x: -999, y: -999 };
  const start = performance.now();
  let frames: Task[] = [];

  const onMouse = (e: PointerEvent) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  };
  window.addEventListener('pointermove', onMouse, { passive: true });
  window.addEventListener('resize', size);

  const seen = new WeakSet<Element>();
  const watch = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting || seen.has(e.target)) return;
        seen.add(e.target);
        watch.unobserve(e.target);
        queue.push({ el: e.target as HTMLElement, at: performance.now() });
      }),
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );

  const reveal = (el: Element) => {
    if (el.classList.contains('built')) return;
    el.classList.add('built');
    el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
  };

  let beginTimer = 0;
  const photoTimer = { id: 0 };
  const begin = () => {
    if (mode === 'work') return;
    mode = 'work';
    loader?.classList.add('off');
    if (word) reveal(word);
    document.querySelectorAll<HTMLElement>('[data-build]').forEach((el) => {
      if (el === word) return;
      if (el.classList.contains('photo')) {
        photoTimer.id = window.setTimeout(() => watch.observe(el), 1900);
      } else {
        watch.observe(el);
      }
    });
  };
  beginTimer = window.setTimeout(begin, 1700);
  const events: (keyof WindowEventMap)[] = ['wheel', 'keydown', 'pointerdown', 'touchstart'];
  events.forEach((t) => window.addEventListener(t, begin, { once: true, passive: true }));

  const assign = (now: number) => {
    queue = queue.filter((q) => {
      const r = q.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > H || now - q.at > 1100) {
        reveal(q.el);
        return false;
      }
      let best: Agent | null = null;
      let bd = 1e9;
      for (const a of named) {
        if (!a.task) {
          const d = Math.hypot(a.x - r.left, a.y - r.top);
          if (d < bd) {
            bd = d;
            best = a;
          }
        }
      }
      if (!best) return true;
      const kind = (q.el.dataset.build || 'Frame') as FrameKind;
      const f: Task = { el: q.el, kind, step: 0, t: now, p: 0, fade: 1, a: best };
      best.task = f;
      best.say = kind === 'Heading' ? 'typing' : pick(BUSY);
      frames.push(f);
      return false;
    });
  };

  const tag = (s: string, x: number, y: number, bg: string, fg: string) => {
    const w = g.measureText(s).width + 12;
    g.fillStyle = bg;
    g.beginPath();
    if (typeof g.roundRect === 'function') g.roundRect(x, y - 9, w, 18, 4);
    else g.rect(x, y - 9, w, 18);
    g.fill();
    g.fillStyle = fg;
    g.fillText(s, x + 6, y + 0.5);
    return w;
  };

  const runFrame = (f: Task, now: number) => {
    const r = f.el.getBoundingClientRect();
    const a = f.a;
    const dt = now - f.t;
    if (f.step === 0) {
      a.tx = r.left;
      a.ty = r.top;
      if (dt > 380 || Math.hypot(a.x - r.left, a.y - r.top) < 12) {
        f.step = 1;
        f.t = now;
      }
    } else if (f.step === 1) {
      f.p = ease(Math.min(1, dt / 380));
      a.x = a.tx = r.left + r.width * f.p;
      a.y = a.ty = r.top + r.height * f.p;
      if (dt >= 380) {
        f.step = 2;
        f.t = now;
        reveal(f.el);
      }
    } else {
      const p = Math.min(1, dt / 900);
      f.fade = 1 - p * p;
      if (f.kind === 'Heading') {
        a.tx = r.left + r.width * Math.min(1, dt / 750);
        a.ty = r.top + r.height * 0.6;
      } else {
        a.tx = r.left + r.width * 0.72;
        a.ty = r.top + r.height * 0.75;
      }
      if (p >= 1) {
        f.done = true;
        a.task = null;
        a.say = '';
        a.until = 0;
      }
    }
    if (!f.step) return;
    const w = r.width * f.p;
    const h = r.height * f.p;
    if (r.bottom < 0 || r.top > H) return;
    g.globalAlpha = f.fade;
    g.fillStyle = 'rgba(255,205,200,.2)';
    g.fillRect(r.left, r.top, w, h);
    g.strokeStyle = '#a9c4ff';
    g.lineWidth = 1.2;
    g.strokeRect(r.left + 0.5, r.top + 0.5, w, h);
    if (f.kind === 'Heading' && f.step === 2 && dt < 760) {
      g.fillStyle = '#ff1f2d';
      g.fillRect(a.tx, r.top - 8, 3, r.height + 16);
    }
    g.font = '500 11px "JetBrains Mono", monospace';
    g.textBaseline = 'middle';
    tag(f.kind, Math.min(r.left, W - 90), Math.max(r.top - 9, 14), '#4c86ff', '#fff');
    if (f.p > 0.4) {
      const s = `${Math.round(w)} × ${Math.round(h)}`;
      tag(s, r.left + w / 2 - g.measureText(s).width / 2 - 6, Math.min(r.top + h + 11, H - 6), '#4c86ff', '#fff');
    }
  };

  const arrow = (x: number, y: number, s: number, ang: number) => {
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    g.scale(s, s);
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(5, 16);
    g.lineTo(8.2, 9);
    g.lineTo(15.5, 6.2);
    g.closePath();
    g.fill();
    g.restore();
  };

  let raf = 0;
  let last = start;
  let lastRender = 0;

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const t = Math.max(0, now - start) / 1000;
    const gr = globe ? globe.getBoundingClientRect() : null;
    const globeOn = !!gr && gr.width > 0 && gr.top < H * 0.95 && gr.bottom > 0;

    // Ambient cursors drift slowly; once the page has settled, render them at
    // half cadence (30fps). Element-building tasks and the contact globe still
    // get full frame rate.
    const ambientOnly = mode === 'work' && frames.length === 0 && queue.length === 0 && !globeOn;
    if (ambientOnly && now - lastRender < 30) return;
    lastRender = now;

    const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
    last = now;
    g.globalAlpha = 1;
    g.clearRect(0, 0, W, H);

    if (mode === 'work') {
      assign(now);
      for (const f of frames) runFrame(f, now);
      for (let i = frames.length - 1; i >= 0; i--) if (frames[i].done) frames.splice(i, 1);
    }

    const idleMax = small ? 1 : 5;
    const rot = t * 0.5;
    const cx = gr ? gr.left + gr.width / 2 : 0;
    const cy = gr ? gr.top + gr.height / 2 : 0;
    const R = gr ? gr.width * 0.46 : 0;

    for (const a of agents) {
      let k = 7;
      let want = 1;
      let spin = true;
      let scale = a.s;
      if (mode === 'burst') {
        const out = Math.min(1, t / 0.55);
        const rad =
          Math.min(W * 0.3, 230) *
          a.orb *
          (t < 0.55 ? 1.5 * ease(out) : 1 + 0.5 * Math.max(0, 1 - (t - 0.55) / 0.35));
        const th = a.ph + t * 2.6;
        a.tx = W / 2 + Math.cos(th) * rad;
        a.ty = H / 2 + Math.sin(th) * rad * 0.62;
        k = 14;
      } else if (a.task) {
        k = 11;
        spin = false;
      } else if (globeOn && gr) {
        const [x, y, z] = a.g;
        const X = x * Math.cos(rot) + z * Math.sin(rot);
        const Z = z * Math.cos(rot) - x * Math.sin(rot);
        a.tx = cx + X * R;
        a.ty = cy + y * R;
        k = 5;
        scale = 0.75 + (Z + 1) * 0.3;
        want = 0.45 + (Z + 1) * 0.275;
        const dx = a.tx - mouse.x;
        const dy = a.ty - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 110 && d > 0) {
          a.tx += (dx / d) * (110 - d);
          a.ty += (dy / d) * (110 - d);
        }
      } else if (a.name) {
        if (now > a.until) {
          a.until = now + rnd(1800, 4200);
          const left = Math.random() < 0.5;
          const top = window.scrollY < H * 0.4;
          a.tx = left ? rnd(0.012, 0.03) * W : (top ? rnd(0.86, 0.93) : rnd(0.955, 0.975)) * W;
          a.ty = (top ? rnd(0.12, 0.48) : rnd(0.15, 0.9)) * H;
        }
        k = 1.8;
        spin = false;
        want = a.i < idleMax ? 0.9 : 0;
      } else {
        if (now > a.until) {
          a.until = now + 1e9;
          a.tx = W / 2 + Math.cos(a.ph) * W * 0.8;
          a.ty = H / 2 + Math.sin(a.ph) * H * 0.8;
        }
        k = 1.6;
        want = 0;
      }

      if (globeOn && !a.task) a.until = 0;

      a.px = a.x;
      a.py = a.y;
      const m = 1 - Math.exp(-k * dt);
      a.x += (a.tx - a.x) * m;
      a.y += (a.ty - a.y) * m;
      a.alpha += (want - a.alpha) * Math.min(1, dt * 5);
      if (a.alpha < 0.02) continue;

      const vx = a.x - a.px;
      const vy = a.y - a.py;
      const v = Math.hypot(vx, vy);
      const goal = spin && v > 0.3 ? Math.atan2(vy, vx) + 2.36 : spin ? a.ang : 0;
      a.ang += Math.atan2(Math.sin(goal - a.ang), Math.cos(goal - a.ang)) * Math.min(1, dt * 12);
      g.fillStyle = a.c;
      if (v > 5) {
        for (let j = 3; j; j--) {
          g.globalAlpha = a.alpha * 0.12 * (4 - j);
          arrow(a.x - vx * j * 0.8, a.y - vy * j * 0.8, scale, a.ang);
        }
      }
      g.globalAlpha = a.alpha;
      if (spin) g.drawImage(glow[a.c], a.x + 5 - 24 * scale, a.y + 5 - 24 * scale, 48 * scale, 48 * scale);
      arrow(a.x, a.y, scale, a.ang);

      if (a.name && !spin && (a.task || window.scrollY < H * 0.4) && a.alpha > 0.5) {
        g.font = '600 11px "Instrument Sans", sans-serif';
        g.textBaseline = 'middle';
        const w = tag(a.name, a.x + 12, a.y + 24, a.c, '#120606');
        if (a.say) {
          g.font = '500 11px "JetBrains Mono", monospace';
          tag(a.say, a.x + 15 + w, a.y + 24, '#000', '#fff');
        }
      }
    }
  };
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    window.clearTimeout(beginTimer);
    window.clearTimeout(photoTimer.id);
    window.removeEventListener('pointermove', onMouse);
    window.removeEventListener('resize', size);
    events.forEach((t) => window.removeEventListener(t, begin));
    watch.disconnect();
  };
}

/** Mounts the full-screen agents canvas. */
export function AgentsCanvas({ names }: { names: string[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const namesKey = names.join('|');

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.remove('js');
      return;
    }
    (window as unknown as { __started?: boolean }).__started = true;
    return startAgents(canvas, namesKey.split('|'));
  }, [namesKey]);

  return <canvas id="agents" ref={ref} aria-hidden="true" />;
}
