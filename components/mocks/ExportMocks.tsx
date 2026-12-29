import type { CSSProperties } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { Icon } from '../Icons';
import { MockWindow } from '../ui';
import DotMap, { mapPos, type MapSpot } from './DotMap';

/** Where each sample market sits on the map (ISO code → coordinate). */
const MARKET_POS: Record<string, [number, number]> = {
  DE: [51.0, 10.2],
  NL: [52.4, 5.4],
  AE: [24.2, 54.4],
  US: [39.5, -98.5],
  GB: [53.6, -1.9],
};

const HEAT: MapSpot[] = [
  { lat: 51, lon: 10, w: 1, r: 9 },
  { lat: 52.3, lon: 5.2, w: 0.92, r: 6 },
  { lat: 24, lon: 54, w: 0.86, r: 9 },
  { lat: 39, lon: -97, w: 0.8, r: 19 },
  { lat: 54, lon: -2, w: 0.74, r: 6 },
  { lat: 24, lon: 45, w: 0.62, r: 9 },
  { lat: 46.5, lon: 2.5, w: 0.6, r: 7 },
  { lat: 42.5, lon: 12.5, w: 0.52, r: 6 },
  { lat: 40, lon: -4, w: 0.46, r: 6 },
  { lat: 52, lon: 19, w: 0.5, r: 6 },
  { lat: 56, lon: -106, w: 0.44, r: 16 },
  { lat: 22, lon: 79, w: 0.42, r: 11 },
  { lat: 35, lon: 104, w: 0.36, r: 15 },
  { lat: 36, lon: 138, w: 0.4, r: 6 },
  { lat: -12, lon: -52, w: 0.3, r: 15 },
  { lat: 27, lon: 30, w: 0.38, r: 8 },
  { lat: -27, lon: 134, w: 0.26, r: 13 },
  { lat: 9, lon: 8, w: 0.28, r: 9 },
  { lat: -29, lon: 25, w: 0.3, r: 8 },
  { lat: 23, lon: -102, w: 0.34, r: 9 },
];

const C = 2 * Math.PI * 42;

/** Circular score gauge. */
export function ScoreRing({ score, size = 112 }: { score: number; size?: number }) {
  return (
    <span
      className="ring"
      style={
        {
          '--off': `${(C * (1 - score / 100)).toFixed(1)}`,
          width: size,
          height: size,
          fontSize: Math.round(size * 0.31),
        } as CSSProperties
      }
    >
      <svg viewBox="0 0 100 100" aria-hidden>
        <circle className="ring-bg" cx="50" cy="50" r="42" />
        <circle className="ring-fg" cx="50" cy="50" r="42" strokeDasharray={C.toFixed(1)} />
      </svg>
      <span className="ring-val">
        <b>{score}</b>
        <small>/100</small>
      </span>
    </span>
  );
}

/** Market heat map with the top-market ranking — the Export AI centrepiece. */
export function ExportMock({ compact }: { compact?: boolean }) {
  const { t } = useLanguage();
  const m = t.mock.export;
  const labelled = new Set(['DE', 'AE', 'US']);

  return (
    <MockWindow title={m.window} tag={t.ui.illustrative} className={`xm${compact ? ' xm--compact' : ''}`}>
      <div className="xm-body">
        <div className="xm-map">
          <div className="xm-map-head">
            <span>{m.potential}</span>
            <span className="xm-scale">
              {m.low}
              <i />
              {m.high}
            </span>
          </div>
          <div className="xm-map-box">
            <DotMap spots={HEAT} className="xm-canvas" />
            {m.markets.map((mk, i) => {
              const pos = MARKET_POS[mk.code];
              if (!pos) return null;
              return (
                <span
                  className={`xm-pin${labelled.has(mk.code) ? ' xm-pin--label' : ''}`}
                  style={{ ...mapPos(pos[0], pos[1]), '--n': i } as CSSProperties}
                  key={mk.code}
                >
                  <i />
                  {labelled.has(mk.code) && (
                    <b>
                      {mk.code}
                      <em>{mk.score}</em>
                    </b>
                  )}
                </span>
              );
            })}
          </div>
        </div>

        <aside className="xm-side">
          <div className="xm-score">
            <ScoreRing score={m.markets[0].score} size={compact ? 84 : 96} />
            <div>
              <p className="xm-kicker">{m.fit}</p>
              <p className="xm-score-name">{m.markets[0].name}</p>
              <p className="xm-score-note">{m.best}</p>
            </div>
          </div>
          <p className="xm-kicker xm-kicker--list">{m.topMarkets}</p>
          <ul className="xm-rank">
            {m.markets.map((mk, i) => (
              <li key={mk.code} style={{ '--n': i } as CSSProperties}>
                <span className="xm-code">{mk.code}</span>
                <span className="xm-name">{mk.name}</span>
                <span className="bar">
                  <i style={{ '--w': mk.score / 100 } as CSSProperties} />
                </span>
                <span className="xm-val">{mk.score}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </MockWindow>
  );
}

/** HS code lookup with suggestions. */
export function HsSearchMock() {
  const { t } = useLanguage();
  const m = t.mock.export;
  return (
    <div className="mini mini--hs">
      <div className="mini-search">
        <Icon name="search" />
        <span className="mini-typed">{m.hsQuery}</span>
      </div>
      <ul className="mini-list">
        {m.hsResults.map((r, i) => (
          <li key={r.code} style={{ '--n': i } as CSSProperties}>
            <span className="mini-code">{r.code}</span>
            <span className="mini-label">{r.label}</span>
            <span className="mini-trend">{r.trend}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Ranked importer / distributor leads. */
export function LeadsMock() {
  const { t } = useLanguage();
  const m = t.mock.export;
  return (
    <div className="mini mini--leads">
      <ul className="mini-list">
        {m.leads.map((l, i) => (
          <li key={l.name} style={{ '--n': i } as CSSProperties}>
            <span className="mini-avatar">{l.code}</span>
            <span className="mini-label">
              {l.name}
              <small>{l.meta}</small>
            </span>
            <span className="mini-match">{l.match}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two-market comparison bars. */
export function CompareMock() {
  const { t } = useLanguage();
  const m = t.mock.export.compare;
  return (
    <div className="mini mini--compare">
      <div className="mini-legend">
        <span>
          <i className="is-a" />
          {m.a}
        </span>
        <span>
          <i className="is-b" />
          {m.b}
        </span>
      </div>
      {m.rows.map((row) => (
        <div className="mini-cmp" key={row.label}>
          <span className="mini-cmp-label">{row.label}</span>
          <span className="bar bar--a">
            <i style={{ '--w': row.a / 100 } as CSSProperties} />
          </span>
          <span className="bar bar--b">
            <i style={{ '--w': row.b / 100 } as CSSProperties} />
          </span>
        </div>
      ))}
    </div>
  );
}

/** Score breakdown used for the "company-specific scoring" feature. */
export function ScoreMock() {
  const { t } = useLanguage();
  const m = t.mock.export;
  return (
    <div className="mini mini--score">
      <ScoreRing score={m.markets[0].score} size={104} />
      <ul className="mini-factors">
        {m.factors.map((f) => (
          <li key={f.label}>
            <span>{f.label}</span>
            <span className="bar">
              <i style={{ '--w': f.v / 100 } as CSSProperties} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
