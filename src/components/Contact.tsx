import { useEffect, useRef, useState } from 'react';
import { portfolio } from '../data/portfolio';
import { useIstTime } from '../lib/useIstTime';
import { BrandIcon } from './Art';

export function Contact() {
  const time = useIstTime();
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${portfolio.email}`;
    }
  };

  return (
    <section id="contact" className="wrap contact" data-nav>
      <div>
        <h2 className="title" data-build="Heading">
          Let&apos;s build <em>something smart.</em>
        </h2>
        <p className="lead" data-build="Text">
          I&apos;m looking for full-stack and Mendix developer roles where I can ship real products.
          Have a project, an opening or just an idea? My inbox is open.
        </p>

        <div className="cta" data-build="Button">
          <a className="btn red" href={`mailto:${portfolio.email}`}>
            Say hello
          </a>
          <button type="button" className="btn small" onClick={copyEmail}>
            {copied ? 'Email copied ✓' : 'Copy email'}
          </button>
          <a
            className="btn small"
            href={`${import.meta.env.BASE_URL}${portfolio.resumeUrl}`}
            target="_blank"
            rel="noreferrer"
          >
            Resume PDF
          </a>
        </div>

        <div className="reach">
          <a className="card" href={`mailto:${portfolio.email}`} data-build="Card">
            <BrandIcon name="mail" />
            <span>
              <strong>Email</strong>
              <span className="mail-line">{portfolio.email}</span>
            </span>
          </a>
          <a
            className="card wa"
            href={portfolio.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            data-build="Card"
          >
            <BrandIcon name="whatsapp" />
            <span>
              <strong>WhatsApp</strong>
              {portfolio.phoneDisplay}
            </span>
          </a>
        </div>

        <div className="social" data-build="Button">
          {portfolio.socials.map((s) => (
            <a key={s.key} href={s.url} target="_blank" rel="noreferrer">
              <BrandIcon name={s.key} />
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <div className="globe-box" aria-hidden="true">
        <div className="globe" id="globe" />
        <p>
          {portfolio.cityLabel} · {time} IST
          <br />
          Open to full-stack &amp; Mendix roles
        </p>
      </div>
    </section>
  );
}
