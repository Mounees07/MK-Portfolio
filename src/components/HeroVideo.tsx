import { useEffect, useRef, useState } from 'react';
import { portfolio } from '../data/portfolio';

const ALT = `${portfolio.firstName} ${portfolio.lastName}`;

/**
 * Hero portrait. The moving portrait is a pre-keyed VP9/WebM with an alpha
 * channel (transparent background baked in offline), so the browser decodes
 * and composites it on the GPU — no per-frame JavaScript, canvas reads or
 * background removal. It sits in the same `.live` layer the reference uses
 * (bottom-anchored in `.photo`, with the CSS mask and grade) and gets the same
 * slow breathing / waist sway / pointer lean as the reference portrait.
 * Falls back to the still cut-out + blink when motion is reduced, the codec is
 * unsupported, or playback fails.
 */
export function HeroVideo({
  src,
  poster,
  blink,
}: {
  src?: string;
  poster?: string;
  blink?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionOk, setMotionOk] = useState(
    () => typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMotionOk(!mq.matches);
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const showVideo = Boolean(src) && motionOk && !failed;

  useEffect(() => {
    const wrap = wrapRef.current;
    const video = videoRef.current;
    if (!wrap || !video || !showVideo) return;

    let inView = true;
    let started = false;
    const sync = () => {
      if (started && inView) {
        const p = video.play();
        if (p) p.catch(() => {});
      } else {
        video.pause();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        sync();
      },
      { threshold: 0.01 }
    );
    io.observe(wrap);

    // Let the opening MK loader finish its first beat before decoding starts.
    const timer = window.setTimeout(() => {
      started = true;
      sync();
    }, 900);

    return () => {
      window.clearTimeout(timer);
      io.disconnect();
      video.pause();
    };
  }, [showVideo]);

  // Slow breathing and a gentle sway from the waist, plus a slight lean
  // towards the pointer — the same motion the reference applies to `.live`.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideo || !motionOk) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let inView = true;
    let lean = 0;
    let aim = 0;
    let last = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') aim = (e.clientX / window.innerWidth) * 2 - 1;
    };
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(video);
    window.addEventListener('pointermove', onMove, { passive: true });

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!inView || now - last < 32) return;
      last = now;
      const t = now / 1000;
      lean += (aim - lean) * 0.04;
      const sway = Math.sin(t * 0.62) * 0.55 + Math.sin(t * 1.13 + 1) * 0.22 + lean * 0.5;
      const breath = Math.sin(t * 1.5);
      video.style.transform = `translate(${(sway * 0.35).toFixed(3)}%, ${(-breath * 0.12).toFixed(3)}%) rotate(${sway.toFixed(3)}deg) scale(${(
        1.004 +
        breath * 0.003
      ).toFixed(4)}, ${(1.006 + breath * 0.006).toFixed(4)})`;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [showVideo, motionOk]);

  return (
    <div ref={wrapRef} className="hero-portrait-wrap">
      {showVideo ? (
        <video
          ref={videoRef}
          className="live hero-portrait-video"
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          controls={false}
          aria-label={ALT}
          onError={() => setFailed(true)}
        />
      ) : (
        poster && (
          <>
            <img
              className="live hero-portrait-base"
              src={poster}
              alt={ALT}
              width={864}
              height={1057}
              decoding="async"
            />
            {blink && (
              <img
                className="live hero-portrait-blink"
                src={blink}
                alt=""
                aria-hidden="true"
                width={864}
                height={1057}
                decoding="async"
              />
            )}
          </>
        )
      )}
    </div>
  );
}
