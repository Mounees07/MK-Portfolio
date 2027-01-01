import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { portfolio, type ProjectItem } from '../data/portfolio';
import { useModal } from '../lib/useModal';
import { AppScene, TIPS } from './AppScene';

const AUTO_MS = 3400;

function ProjectDialog({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const tips = TIPS[project.mockupType];
  useModal(onClose, boxRef);

  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => (s + 1) % tips.length), AUTO_MS + 200);
    return () => window.clearInterval(id);
  }, [tips.length, step]);

  const mailto = `mailto:${portfolio.email}?subject=${encodeURIComponent(`Question about ${project.title}`)}`;

  return createPortal(
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`sim ${project.device}`}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} demo`}
        ref={boxRef}
        tabIndex={-1}
      >
        <button type="button" className="btn small shut" onClick={onClose}>
          Close ✕
        </button>

        <div className="sim-device">
          <div className={`dev ${project.device}`}>
            <span className="scr">
              <AppScene type={project.mockupType} step={step} wide={project.device === 'wide'} />
            </span>
          </div>
        </div>

        <div className="sim-info">
          <span className="kind">
            {project.badge} · {project.kind}
          </span>
          <h2>{project.title}</h2>
          <p className="about-app">{project.description}</p>

          <div className="steps" role="tablist" aria-label="How it works">
            {tips.map((tip, i) => (
              <button
                key={tip}
                type="button"
                role="tab"
                aria-selected={i === step}
                className={i === step ? 'on' : undefined}
                onClick={() => setStep(i)}
              >
                <b>0{i + 1}</b>
                {tip}
              </button>
            ))}
          </div>

          <div className="tags">
            {project.techStack.map((t) => (
              <i key={t}>{t}</i>
            ))}
          </div>

          <div className="bar">
            {project.liveUrl ? (
              <a className="btn red" href={project.liveUrl} target="_blank" rel="noreferrer">
                Open live site ↗
              </a>
            ) : (
              <a className="btn red" href={mailto}>
                Ask about this build
              </a>
            )}
            {project.repoUrl && (
              <a className="btn" href={project.repoUrl} target="_blank" rel="noreferrer">
                View code on GitHub ↗
              </a>
            )}
            <button type="button" className="btn" onClick={onClose}>
              Back to work
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function Work() {
  const [tick, setTick] = useState(0);
  const [open, setOpen] = useState<ProjectItem | null>(null);
  const close = useCallback(() => setOpen(null), []);

  /* all cards play their simulations in a staggered loop */
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => (t + 1) % 24), AUTO_MS);
    return () => window.clearInterval(id);
  }, []);

  const projects = portfolio.projects;

  return (
    <section id="work" className="wrap" data-nav>
      <div className="head">
        <h2 className="title" data-build="Heading">
          Things I&apos;ve <em>shipped.</em>
        </h2>
        <p data-build="Text">
          {projects.length} live demos — eight products built end to end for classrooms, campuses
          and everyday life, plus both of my portfolio sites. Tap any card to watch it work.
        </p>
      </div>

      <div className="apps">
        {projects.map((p, i) => {
          const step = (tick + i) % TIPS[p.mockupType].length;
          const live = p.isLive && p.liveUrl;
          return (
            <article className="app" data-build="Card" key={p.id}>
              <button
                type="button"
                className="stage"
                onClick={() => setOpen(p)}
                aria-label={`Open ${p.title} demo`}
              >
                {p.stat ? (
                  <div className="stat-fig">
                    <b>{p.stat}</b>
                    <span>{p.statUnit}</span>
                  </div>
                ) : (
                  <div className={`dev ${p.device}`}>
                    <span className="scr">
                      <AppScene type={p.mockupType} step={step} wide={p.device === 'wide'} />
                    </span>
                  </div>
                )}
                <span className="doing">{TIPS[p.mockupType][step]}</span>
              </button>

              <div className="cap">
                <h3>{p.title}</h3>
                {live ? (
                  <a className="live-pill" href={p.liveUrl} target="_blank" rel="noreferrer">
                    Live ↗
                  </a>
                ) : (
                  <span className="private">{p.isLive ? 'Live' : p.badge}</span>
                )}
              </div>
              <p className="brief">{p.description}</p>
            </article>
          );
        })}
      </div>

      {open && <ProjectDialog project={open} onClose={close} />}
    </section>
  );
}
