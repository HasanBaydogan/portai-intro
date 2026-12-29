import type { CSSProperties } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { Icon, type IconName } from '../Icons';
import { MockWindow } from '../ui';
import DotMap, { mapPos, type MapSpot } from './DotMap';

/** RFQ line items with a multi-supplier comparison — the FLY AI centrepiece. */
export function RfqMock({ compact }: { compact?: boolean }) {
  const { t } = useLanguage();
  const m = t.mock.fly;

  return (
    <MockWindow title={m.window} tag={t.ui.illustrative} className={`rm${compact ? ' rm--compact' : ''}`}>
      <div className="rm-top">
        <div>
          <p className="rm-id">{m.rfqId}</p>
          <p className="rm-meta">{m.rfqMeta}</p>
        </div>
        <span className="chip chip--green">
          <span className="dot dot--pulse" />
          {m.ready}
        </span>
      </div>

      <div className="rm-table" role="presentation">
        <div className="rm-row rm-row--head">
          <span>{m.colPart}</span>
          <span>{m.colQty}</span>
          {m.suppliers.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        {m.rows.map((row, i) => (
          <div className="rm-row" key={row.pn} style={{ '--n': i } as CSSProperties}>
            <span className="rm-pn">
              {row.pn}
              <small>{row.desc}</small>
            </span>
            <span className="rm-qty">{row.qty}</span>
            {row.quotes.map((q, j) => (
              <span className={`rm-quote${j === row.best ? ' is-best' : ''}`} key={j}>
                {q.price}
                <small>{q.lead}</small>
              </span>
            ))}
          </div>
        ))}
        <span className="rm-scan" aria-hidden />
      </div>

      <div className="rm-foot">
        <div className="rm-margin">
          <p>
            {m.margin}
            <b>{m.marginValue}</b>
          </p>
          <span className="rm-slider">
            <i />
          </span>
        </div>
        <div className="rm-kpi">
          <p>{m.time}</p>
          <b>{m.timeValue}</b>
        </div>
        <span className="rm-send">
          {m.send}
          <Icon name="arrow" />
        </span>
      </div>
    </MockWindow>
  );
}

const SUPPLIER_SPOTS: MapSpot[] = [
  { lat: 39, lon: -96, w: 1, r: 17 },
  { lat: 50, lon: 9, w: 0.95, r: 12 },
  { lat: 40, lon: 33, w: 0.9, r: 7 },
  { lat: 25, lon: 54, w: 0.78, r: 7 },
  { lat: 1.4, lon: 104, w: 0.72, r: 6 },
  { lat: 35, lon: 137, w: 0.6, r: 7 },
  { lat: 53, lon: -2, w: 0.7, r: 6 },
  { lat: 45, lon: -74, w: 0.6, r: 7 },
  { lat: -23, lon: -47, w: 0.45, r: 8 },
  { lat: 22, lon: 78, w: 0.42, r: 9 },
  { lat: 31, lon: 120, w: 0.5, r: 9 },
  { lat: -33, lon: 150, w: 0.36, r: 7 },
  { lat: -26, lon: 28, w: 0.32, r: 6 },
];

const NODES: [number, number][] = [
  [40.0, 33.0],
  [33.9, -84.4],
  [25.8, -80.2],
  [51.5, -0.4],
  [48.4, 11.8],
  [25.2, 55.3],
  [1.3, 103.9],
  [35.6, 139.8],
  [45.5, -73.7],
  [-23.5, -46.6],
];

/** Supplier network footprint. */
export function NetworkMock() {
  return (
    <div className="mini mini--net">
      <div className="net-box">
        <DotMap spots={SUPPLIER_SPOTS} tone="amber" className="net-canvas" />
        {NODES.map(([lat, lon], i) => (
          <span
            className={`net-node${i === 0 ? ' is-hub' : ''}`}
            style={{ ...mapPos(lat, lon), '--n': i } as CSSProperties}
            key={i}
          />
        ))}
      </div>
    </div>
  );
}

/** Margin dial for the pricing engine. */
export function MarginMock() {
  const { t } = useLanguage();
  const m = t.mock.fly;
  return (
    <div className="mini mini--margin">
      <svg className="dial" viewBox="0 0 200 118" aria-hidden>
        <path className="dial-bg" d="M20 104a80 80 0 0 1 160 0" />
        <path className="dial-fg" d="M20 104a80 80 0 0 1 160 0" pathLength={100} />
        <g className="dial-needle">
          <path d="M100 104L100 40" />
          <circle cx="100" cy="104" r="6" />
        </g>
      </svg>
      <div className="dial-read">
        <b>{m.marginValue}</b>
        <span>{m.marginTarget}</span>
      </div>
      <ul className="dial-rows">
        {m.scenarios.map((s) => (
          <li key={s.label} className={s.active ? 'is-active' : undefined}>
            <span>{s.label}</span>
            <b>{s.value}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Customer → supplier → sales chain. */
export function ChainMock() {
  const { t } = useLanguage();
  const m = t.mock.fly;
  const icons: IconName[] = ['mail', 'search', 'gauge', 'doc'];
  return (
    <div className="chain">
      {m.chain.map((step, i) => (
        <div className="chain-step" key={step.title} style={{ '--n': i } as CSSProperties} data-rv="">
          <span className="icon-tile">
            <Icon name={icons[i % icons.length]} />
          </span>
          <p className="chain-kicker">{step.kicker}</p>
          <h3 className="h4">{step.title}</h3>
          <p>{step.desc}</p>
        </div>
      ))}
    </div>
  );
}

/** Alternates and substitutes list for the RFQ automation feature. */
export function PartsMock() {
  const { t } = useLanguage();
  const m = t.mock.fly;
  return (
    <div className="mini mini--parts">
      <ul className="mini-list">
        {m.parts.map((p, i) => (
          <li key={p.pn} style={{ '--n': i } as CSSProperties}>
            <span className="mini-code">{p.pn}</span>
            <span className="mini-label">{p.note}</span>
            <span className={`mini-state mini-state--${p.tone}`}>{p.state}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
