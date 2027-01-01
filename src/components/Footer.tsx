import { useRef } from 'react';
import { portfolio } from '../data/portfolio';
import { useNeon } from '../lib/neon';
import { useIstTime } from '../lib/useIstTime';
import { useVisitCount } from '../lib/useVisitCount';

export function Footer() {
  const time = useIstTime();
  const visits = useVisitCount();
  const nameRef = useRef<HTMLParagraphElement>(null);
  const name = portfolio.fullName.toUpperCase();
  useNeon(nameRef, name, true);

  return (
    <footer>
      <p ref={nameRef} className="outline" aria-hidden="true">
        {portfolio.fullName}
      </p>
      <div className="foot-row">
        <span>
          © {new Date().getFullYear()} {portfolio.firstName} {portfolio.lastName}
        </span>
        <span>
          {portfolio.cityLabel}, India · {time} IST
          {visits !== null && (
            <> · {visits.toLocaleString('en-IN')} {visits === 1 ? 'visit' : 'visits'}</>
          )}
        </span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
