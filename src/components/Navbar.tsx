import { useCallback, useEffect, useRef, useState } from 'react';
import { portfolio } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'reviews', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [active, setActive] = useState(0);
  const [bead, setBead] = useState({ left: 0, width: 0, ready: false });
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  /* which section is under the reading line? */
  useEffect(() => {
    const update = () => {
      const vh = window.innerHeight;
      let current = 0;
      NAV_ITEMS.forEach((item, i) => {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top < vh * 0.45) current = i;
      });
      setActive((prev) => (prev === current ? prev : current));
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  /* slide the glass bead under the active link */
  const measure = useCallback(() => {
    const nav = navRef.current;
    const link = linkRefs.current[active];
    if (!nav || !link) return;
    const n = nav.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    setBead({ left: l.left - n.left, width: l.width, ready: true });
  }, [active]);

  useEffect(() => {
    measure();
    const raf = requestAnimationFrame(measure);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(() => measure()).catch(() => {});
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  return (
    <nav ref={navRef} aria-label="Main">
      <a
        className="logo"
        href="/"
        aria-label="Refresh portfolio"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo(0, 0);
          window.location.href = `${window.location.pathname}${window.location.search}`;
        }}
      >
        {portfolio.monogram}
      </a>
      <span
        className="bead"
        aria-hidden="true"
        style={{ left: `${bead.left}px`, width: `${bead.width}px`, opacity: bead.ready ? 1 : 0 }}
      />
      {NAV_ITEMS.map((item, i) => (
        <a
          key={item.id}
          ref={(el) => {
            linkRefs.current[i] = el;
          }}
          href={`#${item.id}`}
          className={active === i ? 'on' : undefined}
          aria-current={active === i ? 'true' : undefined}
          onClick={() => setActive(i)}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
