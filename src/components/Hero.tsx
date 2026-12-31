import { portfolio } from '../data/portfolio';
import { HeroPortrait } from './Art';

function splitStat(value: string) {
  const suffix = value.endsWith('+') ? '+' : '';
  const num = value.replace(/[^0-9.]/g, '');
  return { num, suffix };
}

export function Hero() {
  return (
    <header id="home" className="hero" data-nav>
      <div className="floor" aria-hidden="true" />

      {/* the giant word behind the portrait */}
      <div className="word" aria-hidden="true">
        {'PORTFOLIO'.split('').map((ch, i) => (
          <span key={i} data-char={ch} style={{ ['--i' as string]: i }}>
            {ch}
          </span>
        ))}
      </div>

      <div className="photo" data-build="Image">
        <HeroPortrait />
      </div>

      <div className="intro">
        <h1 data-build="Heading">
          <span className="hello">{portfolio.greeting}</span>
          <span className="big">
            {portfolio.firstName}
            <br />
            {portfolio.lastName}
            <em>.</em>
          </span>
        </h1>
        <p className="role" data-build="Text">
          {portfolio.roleLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <p className="blurb" data-build="Text">
          {portfolio.tagline}
        </p>
        <div className="cta" data-build="Button">
          <a className="btn red" href="#reviews">
            See my work
          </a>
          <a className="btn" href="#contact">
            Get in touch
          </a>
        </div>
      </div>

      <div className="side">
        <section className="card now" data-build="Frame">
          <div className="now-top">
            <img
              className="avatar"
              src={portfolio.avatarUrl}
              alt={`${portfolio.firstName} ${portfolio.lastName}`}
              width={52}
              height={52}
            />
            <div>
              <p className="mono">
                <span>Currently · {portfolio.currentlyRole}</span>
                <span>{portfolio.cityLabel}, India</span>
              </p>
              <span className="now-live">{portfolio.availability}</span>
            </div>
          </div>
          <h2>{portfolio.statusHeadline}</h2>
          <p>{portfolio.statusSubline}</p>
        </section>

        <div className="stats">
          {portfolio.stats.map((stat) => {
            const { num, suffix } = splitStat(stat.value);
            return (
              <div className="card" data-build="Card" key={stat.label}>
                <b data-count={num} data-suffix={suffix}>
                  {stat.value}
                </b>
                <span>{stat.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </header>
  );
}
