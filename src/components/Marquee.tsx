import { portfolio } from '../data/portfolio';

export function Marquee() {
  const items = [...portfolio.tickerItems, ...portfolio.tickerItems];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={`${item}-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
