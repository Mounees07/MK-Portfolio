import { portfolio } from '../data/portfolio';

export function Record() {
  const hl = portfolio.recordHighlight;
  return (
    <section id="record" className="wrap">
      <div className="record">
        <div>
          <h2 className="title" data-build="Heading">
            Real data. <em>Real results.</em>
          </h2>
          <div className="huge" data-build="Heading">
            <p>
              <b data-count={hl.value} data-suffix={hl.suffix}>
                {hl.value}
                {hl.suffix}
              </b>
            </p>
            <span>{hl.text}</span>
          </div>
        </div>

        <ol className="time" data-build="Frame" aria-label="Experience and education timeline">
          {portfolio.experienceAndEducation.map((entry) => (
            <li key={entry.role}>
              <div>
                <h3>{entry.role}</h3>
                <p>{entry.org}</p>
              </div>
              <b>{entry.badge}</b>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
