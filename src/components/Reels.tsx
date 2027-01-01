import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { portfolio, type VideoReel } from '../data/portfolio';
import { useModal } from '../lib/useModal';
import { AppScene } from './AppScene';

const LEAD = 'REAL PROJECT';
const ACCENT = 'REVIEWS.';

const STREAK_COLORS = ['#ff8a90', '#ff2a3a', '#c20f3a', '#ff5a62'];
const STREAKS = Array.from({ length: 14 }, (_, n) => ({
  l: `${(n * 37) % 100}%`,
  t: `${(n * 61 + 8) % 100}%`,
  w: `${60 + ((n * 47) % 90)}px`,
  c: STREAK_COLORS[n % 4],
  d: `${9 + ((n * 5) % 8)}s`,
  b: `-${((n * 3.7) % 15).toFixed(1)}s`,
}));

function letters(text: string, offset: number) {
  return Array.from(text).map((ch, i) => (
    <i key={`${ch}-${i}`} style={{ ['--i' as string]: offset + i } as CSSProperties}>
      {ch === ' ' ? '\u00a0' : ch}
    </i>
  ));
}

function ReelDialog({ reel, onClose }: { reel: VideoReel; onClose: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  useModal(onClose, boxRef);

  /* keep the simulation rolling until the visitor picks a step */
  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => (s + 1) % reel.captions.length), 3400);
    return () => window.clearInterval(id);
  }, [reel.captions.length, step]);

  return createPortal(
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="reel-player" role="dialog" aria-modal="true" aria-label={`${reel.title} demo`} ref={boxRef} tabIndex={-1}>
        <button type="button" className="btn small shut" onClick={onClose}>
          Close ✕
        </button>

        <div className="rp-screen">
          {reel.videoUrl ? (
            <video src={reel.videoUrl} autoPlay muted loop playsInline controls />
          ) : (
            <AppScene type={reel.scene} step={step} />
          )}
        </div>

        <div className="rp-info">
          <span className="kind">
            {reel.tag} · {reel.duration}
          </span>
          <h2>{reel.title}</h2>
          <p className="about-app">{reel.description}</p>

          <div className="steps" role="tablist" aria-label="Demo steps">
            {reel.captions.map((cap, i) => (
              <button
                key={cap}
                type="button"
                className={i === step ? 'on' : undefined}
                aria-selected={i === step}
                role="tab"
                onClick={() => setStep(i)}
              >
                <b>0{i + 1}</b>
                {cap}
              </button>
            ))}
          </div>

          <div className="rp-meta">
            {reel.metrics.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function Reels() {
  const [open, setOpen] = useState<VideoReel | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const secRef = useRef<HTMLElement>(null);

  /* cards fly in when the section is mostly on screen, and reset once it leaves */
  useEffect(() => {
    const sec = secRef.current;
    if (!sec || !document.documentElement.classList.contains('js')) return;
    if (!('IntersectionObserver' in window)) {
      sec.classList.add('rolling');
      return;
    }
    let live = false;
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[entries.length - 1];
        if (e.isIntersecting && e.intersectionRect.height > window.innerHeight * 0.6 && !live) {
          live = true;
          sec.classList.add('rolling');
        } else if (!e.isIntersecting && live) {
          live = false;
          sec.classList.remove('rolling');
        }
      },
      { threshold: Array.from({ length: 21 }, (_, n) => n / 20) }
    );
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  return (
    <section id="reviews" className="reels" data-nav ref={secRef}>
      {/* sideways motion blur for the rush-in */}
      <svg aria-hidden="true" focusable="false" style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          {[5, 14, 26].map((b, n) => (
            <filter id={`rush${n + 1}`} key={b} x="-30%" width="160%" y="0" height="100%">
              <feGaussianBlur stdDeviation={`${b} 0`} />
            </filter>
          ))}
        </defs>
      </svg>

      <div className="streaks" aria-hidden="true">
        {STREAKS.map((s, i) => (
          <i
            key={i}
            style={
              {
                '--l': s.l,
                '--t': s.t,
                '--w': s.w,
                '--c': s.c,
                '--d': s.d,
                '--b': s.b,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <h2 aria-label={`${LEAD} ${ACCENT}`}>
        <span aria-hidden="true">
          {letters(LEAD, 0)} <em>{letters(ACCENT, LEAD.length + 1)}</em>
        </span>
      </h2>
      <p className="sub">
        Quick walkthroughs of software I have built end to end: a learning and assessment platform,
        an academic management suite, an expense tracker and a medicine reminder. Open any card to
        see how it works.
      </p>

      <div className="deck">
        {portfolio.videoReels.map((reel, n) => (
          <button
            key={reel.id}
            type="button"
            className="reel"
            style={{ ['--n' as string]: n } as CSSProperties}
            onClick={() => setOpen(reel)}
            aria-label={`Open ${reel.title} walkthrough`}
          >
            <span className="screen">
              <AppScene type={reel.scene} step={0} />
            </span>
            <span className="cap">
              <strong>{reel.title}</strong>
              <i>{reel.duration}</i>
            </span>
            <span className="about-it">{reel.description}</span>
          </button>
        ))}
      </div>

      {open && <ReelDialog reel={open} onClose={close} />}
    </section>
  );
}
