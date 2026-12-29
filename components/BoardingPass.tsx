import { useLanguage } from '@/lib/LanguageContext';

const BARS = [3, 1, 2, 1, 1, 3, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2];

/** Decorative boarding pass that frames the closing call to action. */
export default function BoardingPass() {
  const { t } = useLanguage();
  const p = t.home.pass;

  return (
    <div className="pass" aria-hidden>
      <div className="pass-main">
        <div className="pass-top">
          <img src="/assets/brand/aiport.webp" alt="" width={361} height={132} />
          <span>
            {p.title} · {p.titleAlt}
          </span>
        </div>

        <div className="pass-route">
          <div>
            <small>{p.from}</small>
            <b>{p.fromCode}</b>
            <span>{p.fromName}</span>
          </div>
          <div className="pass-line">
            <i />
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 12L3 4l4 8-4 8 19-8z" />
            </svg>
            <i />
          </div>
          <div>
            <small>{p.to}</small>
            <b>{p.toCode}</b>
            <span>{p.toName}</span>
          </div>
        </div>

        <dl className="pass-meta">
          <div>
            <dt>{p.passenger}</dt>
            <dd>{p.passengerValue}</dd>
          </div>
          <div>
            <dt>{p.flight}</dt>
            <dd>{p.flightValue}</dd>
          </div>
          <div>
            <dt>{p.gate}</dt>
            <dd>{p.gateValue}</dd>
          </div>
          <div>
            <dt>{p.seat}</dt>
            <dd>{p.seatValue}</dd>
          </div>
        </dl>
      </div>

      <div className="pass-stub">
        <small>{p.boarding}</small>
        <b>{p.boardingValue}</b>
        <span className="pass-bars">
          {BARS.map((w, i) => (
            <i key={i} style={{ width: w }} />
          ))}
        </span>
        <span className="pass-no">{p.flightValue}</span>
      </div>
    </div>
  );
}
