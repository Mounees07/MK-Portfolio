import { Brain, Code2, Database, Server, Smartphone, Sparkles, Wrench } from 'lucide-react';
import { portfolio, type SkillGroup } from '../data/portfolio';

const ICONS: Record<SkillGroup['icon'], typeof Sparkles> = {
  code: Code2,
  server: Server,
  brain: Brain,
  database: Database,
  smartphone: Smartphone,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="wrap" data-nav>
      <div className="head">
        <h2 className="title" data-build="Heading">
          The <em>toolkit.</em>
        </h2>
        <p data-build="Text">
          The stack I reach for when a campus workflow, a business idea or a messy process has to
          become a dependable product.
        </p>
      </div>

      <div className="tools">
        {portfolio.skillGroups.map((group) => {
          const Icon = ICONS[group.icon];
          return (
            <article className="card" data-build="Card" key={group.category}>
              <span className="ico" aria-hidden="true">
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <h3>{group.category}</h3>
              <p>{group.subtitle}</p>
              <div className="tags">
                {group.skills.map((s) => (
                  <i key={s}>{s}</i>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
