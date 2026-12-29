import {
  Fragment,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import { Icon } from './Icons';

/** Inline style helper for the reveal stagger index. */
export const stagger = (i: number) => ({ '--i': i }) as CSSProperties;

/**
 * Renders copy where *asterisks* mark the serif-italic accent words,
 * e.g. "Yapay zekâ ile *kalkışa hazır.*"
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split('*');
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <em className="accent" key={i}>
            {keepHyphens(part)}
          </em>
        ) : (
          <Fragment key={i}>{keepHyphens(part)}</Fragment>
        )
      )}
    </>
  );
}

/** Keeps hyphenated words ("e-ticaret") and numeric ranges ("50–100") on one line. */
function keepHyphens(text: string): ReactNode {
  if (!/-|\d–\d/.test(text)) return text;
  return text.split(/(\S+-\S+|\d+–\d+\S*)/).map((chunk, i) =>
    i % 2 === 1 ? (
      <span className="nw" key={i}>
        {chunk}
      </span>
    ) : (
      chunk
    )
  );
}

/** Same protection for plain copy: wrap a lead or intro string with it. */
export const nb = (text: ReactNode): ReactNode => (typeof text === 'string' ? keepHyphens(text) : text);

type SectionHeadProps = {
  eyebrow?: string;
  index?: string;
  title: string;
  lead?: string;
  center?: boolean;
  /** Puts the lead in a second column, aligned to the title baseline. */
  split?: boolean;
  as?: 'h1' | 'h2' | 'h3';
  size?: 'h1' | 'h2' | 'h3';
  children?: ReactNode;
};

export function SectionHead({
  eyebrow,
  index,
  title,
  lead,
  center,
  split,
  as: Tag = 'h2',
  size = 'h2',
  children,
}: SectionHeadProps) {
  const head = (
    <>
      {eyebrow && (
        <p className="eyebrow">
          {index && <span className="idx">{index}</span>}
          {eyebrow}
        </p>
      )}
      <Tag className={size}>
        <Rich text={title} />
      </Tag>
    </>
  );

  if (split) {
    return (
      <div className="section-head section-head--split" data-rv="">
        <div className="section-head-main">{head}</div>
        <div>
          {lead && <p className="lead">{nb(lead)}</p>}
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={`section-head${center ? ' section-head--center' : ''}`} data-rv="">
      {head}
      {lead && <p className="lead">{nb(lead)}</p>}
      {children}
    </div>
  );
}

/** Counts up to the number found in `text` the first time it scrolls into view. */
export function CountUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.textContent = text;

    const match = text.match(/\d[\d.,]*/);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!match || reduce || !('IntersectionObserver' in window)) return;

    const numStr = match[0];
    const sepMatch = numStr.match(/[.,]/);
    const sep = sepMatch ? sepMatch[0] : '';
    const target = parseInt(numStr.replace(/[.,]/g, ''), 10);
    if (!Number.isFinite(target)) return;

    const idx = match.index ?? 0;
    const prefix = text.slice(0, idx);
    const suffix = text.slice(idx + numStr.length);
    const fmt = (v: number) =>
      sep ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, sep) : String(v);

    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const t0 = performance.now();
        const duration = 1500;
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = prefix + fmt(Math.round(target * eased)) + suffix;
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text]);

  return <span ref={ref}>{text}</span>;
}

export type StatItem = { value: string; label: string; detail?: string };

export function Stats({ items, cols }: { items: readonly StatItem[]; cols?: 3 | 4 }) {
  return (
    <div className={`stats${cols === 3 ? ' stats--3' : ''}`} data-rv="">
      {items.map((s) => {
        // "250+ saat" -> number + a smaller unit, so every tile keeps one line.
        const unit = s.value.match(/^(\S*\d\S*)\s+(\D+)$/);
        return (
          <div className="stat" key={s.label}>
            <span className="stat-v">
              <CountUp text={unit ? unit[1] : s.value} />
              {unit && <small className="stat-u">{unit[2]}</small>}
            </span>
            <p className="stat-l">{s.label}</p>
            {s.detail && <p className="stat-d">{s.detail}</p>}
          </div>
        );
      })}
    </div>
  );
}

export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <div className="faq" data-rv="">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.q}>
            <h3 style={{ margin: 0 }}>
              <button
                type="button"
                className="faq-q"
                aria-expanded={isOpen}
                aria-controls={`${uid}-a-${i}`}
                id={`${uid}-q-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <span className="faq-icon">
                  <Icon name="plus" />
                </span>
              </button>
            </h3>
            <div
              className="faq-a"
              id={`${uid}-a-${i}`}
              role="region"
              aria-labelledby={`${uid}-q-${i}`}
              // Collapsed answers stay in the DOM for the height animation,
              // so they are taken out of the tab order and the a11y tree here.
              {...(isOpen ? {} : { inert: '' as unknown as boolean })}
            >
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Approach-light strip used as a quiet divider between sections. */
export function Runway({ count = 15 }: { count?: number }) {
  return (
    <div className="runway" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <i key={i} style={{ '--n': i } as CSSProperties} />
      ))}
    </div>
  );
}

type MockWindowProps = {
  title: string;
  tag?: string;
  className?: string;
  children: ReactNode;
};

/** Browser-like frame around the code-drawn product illustrations. */
export function MockWindow({ title, tag, className, children }: MockWindowProps) {
  return (
    <div className={`mock${className ? ` ${className}` : ''}`}>
      <div className="mock-bar">
        <span className="mock-dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="mock-title">{title}</span>
        {tag && <span className="mock-tag">{tag}</span>}
      </div>
      {children}
    </div>
  );
}

type CtaBandProps = {
  title: string;
  text: string;
  btn: string;
  href?: string;
  secondary?: { label: string; href: string; external?: boolean };
};

export function CtaBand({ title, text, btn, href = '/contact', secondary }: CtaBandProps) {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="cta-band" data-rv="scale">
          <svg className="cta-band-path" viewBox="0 0 760 420" fill="none" aria-hidden>
            <path
              className="dash"
              d="M20 400C180 380 330 300 470 190S690 40 740 20"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <g transform="translate(726 8) rotate(-28)">
              <path
                d="M22 0L0 8l8 3.500L11.500 20 22 0z"
                fill="rgba(155,220,255,0.95)"
              />
            </g>
          </svg>
          <div className="cta-band-copy">
            <h2 className="h2">
              <Rich text={title} />
            </h2>
            <p className="lead">{nb(text)}</p>
          </div>
          <div className="btn-row">
            <Link className="btn btn-primary btn-lg" href={href}>
              {btn}
              <Icon name="arrow" className="arr" />
            </Link>
            {secondary &&
              (secondary.external ? (
                <a
                  className="btn btn-ghost btn-lg"
                  href={secondary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {secondary.label}
                  <Icon name="arrowUp" className="arr-up" />
                </a>
              ) : (
                <Link className="btn btn-ghost btn-lg" href={secondary.href}>
                  {secondary.label}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Sets the amount in "10.000 ₺’den başlayan" / "from 10.000 ₺" large and the rest small. */
export function Price({ text }: { text: string }) {
  const match = text.match(/(?:₺\s?)?\d[\d.,]*(?:\s?₺)?/);
  if (!match) return <>{text}</>;
  const idx = match.index ?? 0;
  const before = text.slice(0, idx);
  const after = text.slice(idx + match[0].length);
  return (
    <>
      {before && <small>{before}</small>}
      {match[0]}
      {after && <small>{after}</small>}
    </>
  );
}
