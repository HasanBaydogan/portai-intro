import type { CSSProperties } from 'react';
import { Icon } from '@/components/Icons';
import { MockWindow } from '@/components/ui';
import { useLanguage } from '@/lib/LanguageContext';

/** Decorative line art for the four service lines. Purely illustrative, hidden from AT. */

export function AiVisual() {
  return (
    <svg className="sv sv--ai" viewBox="0 0 320 200" fill="none" aria-hidden>
      <g className="sv-links" stroke="currentColor" strokeWidth="1">
        <path d="M60 46L160 100M60 100h100M60 154l100-54M160 100l100-48M160 100h100M160 100l100 48" />
      </g>
      <g className="sv-pulse" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M60 46L160 100" pathLength={100} />
        <path d="M60 154l100-54" pathLength={100} />
        <path d="M160 100l100-48" pathLength={100} />
        <path d="M160 100l100 48" pathLength={100} />
      </g>
      {[46, 100, 154].map((y) => (
        <circle key={y} cx="60" cy={y} r="7" className="sv-node" />
      ))}
      {[52, 100, 148].map((y) => (
        <circle key={y} cx="260" cy={y} r="7" className="sv-node" />
      ))}
      <circle cx="160" cy="100" r="26" className="sv-core-glow" />
      <circle cx="160" cy="100" r="17" className="sv-core" />
      <path
        d="M160 89l2.800 8.200 8.200 2.800-8.200 2.800-2.800 8.200-2.800-8.200-8.200-2.800 8.200-2.800 2.800-8.200z"
        className="sv-spark"
      />
    </svg>
  );
}

export function ProductVisual() {
  return (
    <svg className="sv sv--product" viewBox="0 0 320 200" fill="none" aria-hidden>
      <g className="sv-layer sv-layer--3">
        <rect x="92" y="34" width="176" height="112" rx="12" />
      </g>
      <g className="sv-layer sv-layer--2">
        <rect x="72" y="50" width="176" height="112" rx="12" />
      </g>
      <g className="sv-layer sv-layer--1">
        <rect x="52" y="66" width="176" height="112" rx="12" className="sv-front" />
        <rect x="66" y="82" width="58" height="8" rx="4" className="sv-fill" />
        <rect x="66" y="100" width="148" height="34" rx="7" className="sv-ghost" />
        <rect x="66" y="144" width="42" height="18" rx="9" className="sv-fill" />
        <rect x="116" y="144" width="42" height="18" rx="9" className="sv-ghost" />
        <path d="M76 126l14-12 12 8 16-16 18 10 20-14 22 10" className="sv-line" />
      </g>
    </svg>
  );
}

export function CommerceVisual() {
  return (
    <svg className="sv sv--commerce" viewBox="0 0 320 200" fill="none" aria-hidden>
      {[0, 1, 2].map((i) => (
        <g key={i} className="sv-tile" style={{ '--n': i } as CSSProperties} transform={`translate(${48 + i * 80} 38)`}>
          <rect width="68" height="92" rx="10" className="sv-front" />
          <rect x="8" y="8" width="52" height="46" rx="6" className="sv-ghost" />
          <rect x="8" y="62" width="36" height="6" rx="3" className="sv-fill" />
          <rect x="8" y="74" width="22" height="6" rx="3" className="sv-dim" />
        </g>
      ))}
      <g className="sv-cart">
        <rect x="96" y="146" width="128" height="30" rx="15" className="sv-pill" />
        <path d="M112 156h3l2 9h10l2-6h-13" className="sv-line" />
        <rect x="138" y="158" width="46" height="6" rx="3" className="sv-fill" />
        <circle cx="206" cy="161" r="7" className="sv-ok" />
        <path d="M203 161l2 2 4-4.500" className="sv-okmark" />
      </g>
    </svg>
  );
}

export function HardwareVisual() {
  return (
    <svg className="sv sv--hardware" viewBox="0 0 320 200" fill="none" aria-hidden>
      <g className="sv-traces" stroke="currentColor" strokeWidth="1">
        <path d="M30 60h66v20M30 100h80M30 140h66v-20M290 60h-66v20M290 100h-80M290 140h-66v-20M130 20v46M160 20v40M190 20v46M130 180v-46M160 180v-40M190 180v-46" />
      </g>
      <g className="sv-pulse" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M30 100h80" pathLength={100} />
        <path d="M290 100h-80" pathLength={100} />
        <path d="M160 20v40" pathLength={100} />
        <path d="M160 180v-40" pathLength={100} />
      </g>
      <rect x="110" y="60" width="100" height="80" rx="12" className="sv-front" />
      <rect x="130" y="78" width="60" height="44" rx="7" className="sv-ghost" />
      <rect x="143" y="90" width="34" height="20" rx="4" className="sv-fill" />
      {[30, 290].map((x) =>
        [60, 100, 140].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.500" className="sv-node" />)
      )}
    </svg>
  );
}

/** Raw phone photo on the left, studio set on the right. */
export function StudioMock({ raw, studio, variants }: { raw: string; studio: string; variants: string }) {
  return (
    <div className="studio">
      <figure className="studio-raw">
        <span className="studio-shot">
          <svg viewBox="0 0 120 120" aria-hidden>
            <rect x="34" y="26" width="52" height="70" rx="5" />
            <path d="M34 54h52M60 26v70" />
            <circle cx="54" cy="68" r="2.200" />
            <circle cx="66" cy="68" r="2.200" />
          </svg>
        </span>
        <figcaption>{raw}</figcaption>
      </figure>
      <span className="studio-arrow" aria-hidden>
        <svg viewBox="0 0 60 24" fill="none">
          <path d="M2 12h52M46 4l8 8-8 8" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <figure className="studio-out">
        <div className="studio-grid">
          {[0, 1, 2, 3].map((i) => (
            <span className={`studio-shot studio-shot--${i}`} key={i}>
              <svg viewBox="0 0 120 120" aria-hidden>
                <rect x="34" y="26" width="52" height="70" rx="5" />
                <path d="M34 54h52M60 26v70" />
                <circle cx="54" cy="68" r="2.200" />
                <circle cx="66" cy="68" r="2.200" />
              </svg>
            </span>
          ))}
        </div>
        <figcaption>
          {studio}
          <span className="studio-swatches" aria-label={variants}>
            <i />
            <i />
            <i />
            <i />
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

/** Browser chrome around a real site screenshot. */
export function BrowserShot({ src, alt, url }: { src: string; alt: string; url: string }) {
  return (
    <div className="shot">
      <div className="shot-bar">
        <span className="mock-dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="shot-url">{url}</span>
      </div>
      <img src={src} alt={alt} loading="lazy" width={1280} height={600} />
    </div>
  );
}

/** An agent run from request to evaluated answer; hero visual of the AI services page. */
export function AgentMock() {
  const { t } = useLanguage();
  const m = t.mock.ai;
  return (
    <MockWindow title={m.title} tag={t.ui.illustrative} className="am">
      <div className="am-body" data-rv="fade">
        <div className="am-req">
          <span className="am-k">{m.reqLabel}</span>
          <p>{m.req}</p>
        </div>
        <ol className="am-steps">
          {m.steps.map((s, i) => (
            <li key={s.k} style={{ '--n': i } as CSSProperties}>
              <span className="am-code">{s.k}</span>
              <span className="am-label">{s.label}</span>
              <span className="am-meta">{s.meta}</span>
              <span className="am-check" aria-hidden>
                <Icon name="check" />
              </span>
            </li>
          ))}
        </ol>
        <div className="am-eval">
          <div className="am-eval-head">
            <span className="am-k">{m.evalTitle}</span>
            <span className="chip chip--green">
              <i className="dot dot--pulse" />
              {m.live}
            </span>
          </div>
          {m.evals.map((e, i) => (
            <div className="am-bar" key={e.label}>
              <span>{e.label}</span>
              <span className="bar" style={{ '--w': e.value / 100, '--n': i + 4 } as CSSProperties}>
                <i />
              </span>
              <b>%{e.value}</b>
            </div>
          ))}
        </div>
      </div>
    </MockWindow>
  );
}

const CLIMB = 'M46 236C104 230 114 186 166 178S238 126 288 114 360 62 410 52';
const CLIMB_POINTS = [
  [46, 236],
  [166, 178],
  [288, 114],
  [410, 52],
] as const;

/** Product maturity drawn as a climb profile with one waypoint per stage. */
export function ClimbMock({ stages, label, caption }: { stages: readonly string[]; label: string; caption: string }) {
  return (
    <figure className="climb" data-rv="fade" aria-label={label}>
      <figcaption className="climb-cap">
        <span>{caption}</span>
        <span className="climb-cap-line" aria-hidden />
        <Icon name="plane" />
      </figcaption>
      <svg viewBox="0 0 456 280" fill="none" aria-hidden>
        <defs>
          <linearGradient id="climb-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgb(var(--accent-rgb))" stopOpacity="0.26" />
            <stop offset="1" stopColor="rgb(var(--accent-rgb))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="climb-grid">
          {[52, 114, 178, 236].map((y) => (
            <path key={y} d={`M18 ${y}H438`} />
          ))}
        </g>
        <path className="climb-area" d={`${CLIMB}V266H46Z`} fill="url(#climb-area)" />
        <path className="climb-path" d={CLIMB} pathLength={100} />
        {CLIMB_POINTS.map(([x, y], i) => (
          <g className="climb-pt" key={x} style={{ '--n': i } as CSSProperties}>
            <path className="climb-drop" d={`M${x} ${y + 12}V266`} />
            <circle className="climb-halo" cx={x} cy={y} r="11" />
            <circle className="climb-dot" cx={x} cy={y} r="4.5" />
          </g>
        ))}
      </svg>
      <ol className="climb-labels">
        {stages.map((s, i) => (
          <li key={s} style={{ '--n': i } as CSSProperties}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            {s}
          </li>
        ))}
      </ol>
    </figure>
  );
}
