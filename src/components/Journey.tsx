import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { portfolio, type CertItem, type JourneyItem } from '../data/portfolio';
import { useModal } from '../lib/useModal';
import { CertArt, PhotoArt } from './Art';

/* ---------- lightbox for a hanging print ---------- */
function PhotoDialog({ item, onClose }: { item: JourneyItem; onClose: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  useModal(onClose, boxRef);
  return createPortal(
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button type="button" className="btn small shut" onClick={onClose}>
        Close ✕
      </button>
      <div className="photo-big" role="dialog" aria-modal="true" aria-label={item.photoLabel} ref={boxRef} tabIndex={-1}>
        <span className="print-art">
          <PhotoArt variant={item.art} />
        </span>
        <span className="note">
          {item.photoLabel} · {item.year}
        </span>
      </div>
    </div>,
    document.body,
  );
}

/* ---------- lightbox for a real certificate scan ---------- */
function CertDialog({ cert, onClose }: { cert: CertItem; onClose: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  useModal(onClose, boxRef);
  return createPortal(
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button type="button" className="btn small shut" onClick={onClose}>
        Close ✕
      </button>
      <div className="cert-wrap" role="dialog" aria-modal="true" aria-label={`${cert.title} certificate`} ref={boxRef} tabIndex={-1}>
        <CertArt cert={cert} big />
      </div>
    </div>,
    document.body,
  );
}

/* ---------- the journey itself ---------- */
export function Journey() {
  const pathRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<SVGPathElement>(null);
  const [photo, setPhoto] = useState<JourneyItem | null>(null);
  const [cert, setCert] = useState<CertItem | null>(null);
  const closePhoto = useCallback(() => setPhoto(null), []);
  const closeCert = useCallback(() => setCert(null), []);

  /* draw the red thread from nail to nail */
  useEffect(() => {
    const path = pathRef.current;
    const line = threadRef.current;
    if (!path || !line) return;
    const svg = line.ownerSVGElement;

    const draw = () => {
      const box = path.getBoundingClientRect();
      const pins = Array.from(path.querySelectorAll<HTMLElement>('.pin'));
      if (pins.length < 2 || !svg) return;
      const pts = pins.map((pin) => {
        const r = pin.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.bottom - box.top - 2 };
      });

      svg.setAttribute('viewBox', `0 0 ${Math.max(1, box.width)} ${Math.max(1, box.height)}`);
      let d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const my = (a.y + b.y) / 2;
        d += ` C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}`;
      }
      line.setAttribute('d', d);
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(path);
    window.addEventListener('resize', draw);
    const settle = window.setTimeout(draw, 350);
    document.fonts?.ready.then(draw).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', draw);
      window.clearTimeout(settle);
    };
  }, []);

  /* let each print start swinging once it has been seen */
  useEffect(() => {
    const pegs = Array.from(document.querySelectorAll<HTMLElement>('#journey .peg'));
    if (!('IntersectionObserver' in window)) {
      pegs.forEach((p) => p.classList.add('seen'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('seen');
          io.unobserve(e.target);
        }),
      { threshold: 0.2 }
    );
    pegs.forEach((p) => io.observe(p));
    return () => io.disconnect();
  }, []);

  return (
    <section id="journey" className="wrap" data-nav>
      <div className="head">
        <h2 className="title" data-build="Heading">
          My <em>journey.</em>
        </h2>
        <p data-build="Text">
          From my first year at BIT to a Grand Finale in Smart India Hackathon — every milestone hangs
          off the same red thread.
        </p>
      </div>

      <div className="path" ref={pathRef}>
        <svg className="thread" aria-hidden="true">
          <path ref={threadRef} d="" />
        </svg>

        {portfolio.journey.map((j) => {
          const sway = j.swayDuration;
          const frac = (28 - j.tilt) / 56;
          const swingStyle = {
            '--d': `${-(frac * sway).toFixed(2)}s`,
            '--rest': `${j.tilt}deg`,
            animationDuration: `${sway}s`,
          } as CSSProperties;

          return (
            <div className="stop" key={j.id}>
              <div className="peg" data-build="Frame">
                <span className="pin">{j.year}</span>
                <button
                  type="button"
                  className="swing"
                  style={swingStyle}
                  onClick={() => setPhoto(j)}
                  aria-label={`View snapshot: ${j.photoLabel} (${j.note})`}
                >
                  <svg className="strings" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M28 0 L50 26 M72 0 L50 26" />
                  </svg>
                  <span className="print">
                    <span className="print-art">
                      <PhotoArt variant={j.art} />
                    </span>
                    <span className="note">{j.note}</span>
                  </span>
                </button>
              </div>

              <div className="told card" data-build="Card">
                <span className="when">
                  {j.phase} · {j.year}
                </span>
                <h3>{j.title}</h3>
                {j.highlightStat && (
                  <p className="score">
                    <b>{j.highlightStat}</b>
                    <span>{j.unit}</span>
                  </p>
                )}
                <p>{j.summary}</p>
                <ul className="jobs">
                  {j.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                {j.linkLabel && j.linkUrl && (
                  <a className="btn small" href={j.linkUrl}>
                    {j.linkLabel}
                  </a>
                )}
                {j.certs && j.certs.length > 0 && (
                  <div className="cert-stack">
                    {j.certs.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className="cert"
                        onClick={() => setCert(c)}
                        aria-label={`Open certificate: ${c.title}`}
                      >
                        <CertArt cert={c} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {photo && <PhotoDialog item={photo} onClose={closePhoto} />}
      {cert && <CertDialog cert={cert} onClose={closeCert} />}
    </section>
  );
}
