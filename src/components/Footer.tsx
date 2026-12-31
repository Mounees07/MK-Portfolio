import { portfolio } from '../data/portfolio';
import { useIstTime } from '../lib/useIstTime';

export function Footer() {
  const time = useIstTime();
  return (
    <footer>
      <div className="outline-stage" aria-hidden="true">
        <div className="outline-wrap">
          <div className="outline" data-text={portfolio.fullName}>
            {portfolio.fullName.split('').map((ch, i) => (
              <span
                key={i}
                className={ch === ' ' ? 'space' : 'ch'}
                data-ch={ch}
                style={{ ['--i' as string]: i }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </div>
          <span className="outline-spark spark-1" />
          <span className="outline-spark spark-2" />
        </div>
      </div>
      <div className="foot-row">
        <span>
          © {new Date().getFullYear()} {portfolio.firstName} {portfolio.lastName}. Built with React
          &amp; TypeScript.
        </span>
        <span>
          {portfolio.cityLabel}, India · {time} IST
        </span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
