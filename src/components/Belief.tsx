import { portfolio } from '../data/portfolio';

export function Belief() {
  return (
    <section id="belief" className="wrap belief">
      <h2 className="title" data-build="Heading">
        Better <em>together.</em>
      </h2>

      <div className="ways">
        {portfolio.softSkills.map((card) => (
          <article className="card" data-build="Card" key={card.title}>
            <h3>{card.title}</h3>
            <b>{card.metric}</b>
            <p>{card.description}</p>
          </article>
        ))}
        <blockquote data-build="Card">{portfolio.quote}</blockquote>
      </div>
    </section>
  );
}
