import { useEffect, useRef } from 'react';
import { portfolio } from '../data/portfolio';
import { DeskArt } from './Art';

interface Word {
  text: string;
  hl: boolean;
}

const STORY_WORDS: Word[] = portfolio.bioSegments.flatMap((seg) =>
  seg.text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((text) => ({ text, hl: seg.highlight }))
);

export function About() {
  const storyRef = useRef<HTMLParagraphElement>(null);

  /* light the story up word by word as it scrolls through the viewport */
  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;
    const words = Array.from(story.querySelectorAll<HTMLSpanElement>('span[data-w]'));
    const update = () => {
      const vh = window.innerHeight;
      const r = story.getBoundingClientRect();
      const n = ((vh * 0.92 - r.top) / (r.height + vh * 0.06)) * words.length;
      words.forEach((w, i) => {
        const lit = i < n;
        if (w.classList.contains('lit') !== lit) w.classList.toggle('lit', lit);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section id="about" className="wrap about" data-nav>
      <figure data-build="Image">
        <DeskArt />
      </figure>

      <div className="who">
        <h2 className="title" data-build="Heading">
          My <em>background.</em>
        </h2>

        <p className="story" ref={storyRef}>
          {STORY_WORDS.map((w, i) => (
            <span
              key={i}
              data-w
              className={w.hl ? 'is-hl' : undefined}
              style={w.hl ? { color: 'var(--red)' } : undefined}
            >
              {w.text}
              {i < STORY_WORDS.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>

        <dl data-build="Frame">
          {portfolio.aboutFacts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
