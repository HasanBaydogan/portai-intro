import { Fragment, type ReactNode } from 'react';
import Link from 'next/link';
import Layout from './Layout';
import Seo from './Seo';
import { Icon, type IconName } from './Icons';
import { CtaBand, Price, Rich, nb, stagger } from './ui';
import { useLanguage } from '@/lib/LanguageContext';

export type Tone = 'brand' | 'amber' | 'violet' | 'green';
export type Crumb = { label: string; href?: string };

/** Accent colour of each product and service line. */
export const TONES: Record<string, Tone> = {
  'export-ai': 'brand',
  'fly-ai': 'amber',
  'erp-aero': 'violet',
  ai: 'brand',
  'digital-product': 'violet',
  'e-commerce': 'green',
  hardware: 'amber',
};

export function Crumbs({ items }: { items: readonly Crumb[] }) {
  const { t } = useLanguage();
  return (
    <nav className="crumbs" aria-label={t.ui.breadcrumb}>
      <Link href="/">{t.ui.home}</Link>
      {items.map((c, i) => (
        <Fragment key={c.label}>
          <span className="sep" aria-hidden>
            /
          </span>
          {c.href && i < items.length - 1 ? (
            <Link href={c.href}>{c.label}</Link>
          ) : (
            <span aria-current="page">{c.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}

export type StripItem = { label: string; value: string; on?: boolean };

/** Looks up the departures-board entry of a page so its hero can show flight, gate and status. */
export function useFlightStrip(href: string): StripItem[] | undefined {
  const { t } = useLanguage();
  const row = t.home.board.rows.find((r) => r.href === href);
  if (!row) return undefined;
  const c = t.home.board.cols;
  return [
    { label: c.flight, value: row.code },
    { label: c.gate, value: row.gate },
    { label: c.status, value: row.status, on: row.tone !== 'muted' },
  ];
}

type PageHeroProps = {
  tone?: Tone;
  crumbs: readonly Crumb[];
  logo?: { src: string; alt: string };
  chips?: ReactNode;
  eyebrow?: string;
  title: string;
  lead?: string;
  actions?: ReactNode;
  strip?: StripItem[];
  visual?: ReactNode;
  /** Full-bleed background photograph. */
  bg?: string;
  wide?: boolean;
  children?: ReactNode;
};

export function PageHero({
  tone,
  crumbs,
  logo,
  chips,
  eyebrow,
  title,
  lead,
  actions,
  strip,
  visual,
  bg,
  wide = true,
  children,
}: PageHeroProps) {
  return (
    <section className={`phero${tone ? ` tone-${tone}` : ''}${bg ? ' phero--media' : ''}`}>
      {bg && (
        <div className="phero-bg" aria-hidden>
          <img src={bg} alt="" />
        </div>
      )}
      <div className={wide ? 'container-wide' : 'container'}>
        <div className={`phero-grid${visual ? '' : ' phero-grid--solo'}`}>
          <div className="phero-copy">
            <Crumbs items={crumbs} />
            {(logo || chips) && (
              <div className="phero-brand">
                {logo && <img className="phero-logo" src={logo.src} alt={logo.alt} />}
                {chips}
              </div>
            )}
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="h1">
              <Rich text={title} />
            </h1>
            {lead && <p className="lead">{nb(lead)}</p>}
            {actions && <div className="btn-row">{actions}</div>}
            {strip && (
              <p className="fstrip">
                {strip.map((s) => (
                  <span key={s.label}>
                    {s.label}
                    <b className={s.on ? 'on' : undefined}>{s.value}</b>
                  </span>
                ))}
              </p>
            )}
          </div>
          {visual && <div className="phero-visual">{visual}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}

type FeatureCardProps = {
  index?: number;
  visual?: ReactNode;
  kicker?: string;
  title: string;
  desc: string;
  bullets?: readonly string[];
  children?: ReactNode;
};

/** Card with an illustration on top; used for product capabilities. */
export function FeatureCard({ index = 0, visual, kicker, title, desc, bullets, children }: FeatureCardProps) {
  return (
    <article className="card fcard" data-rv="" style={stagger(index)}>
      {visual && <div className="fcard-visual">{visual}</div>}
      <div className="fcard-body">
        {kicker && <p className="fcard-kicker">{kicker}</p>}
        <h3 className="h3">{title}</h3>
        <p className="fcard-desc">{desc}</p>
        {bullets && bullets.length > 0 && (
          <ul className="dashes">
            {bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {children}
      </div>
    </article>
  );
}

/** Photograph in a rounded frame, optionally with floating overlays. */
export function Frame({
  src,
  alt,
  ratio,
  className,
  children,
}: {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`frame-wrap${className ? ` ${className}` : ''}`}>
      <div className="frame" style={ratio ? { aspectRatio: ratio } : undefined}>
        <img src={src} alt={alt} loading="lazy" />
      </div>
      {children}
    </div>
  );
}

/** The other two products, as onward links at the end of a product page. */
export function OtherProducts({ current }: { current: string }) {
  const { t } = useLanguage();
  const items = t.productsNav.items.filter((p) => p.key !== current);
  return (
    <section className="section section--tight">
      <div className="container">
        <p className="eyebrow" data-rv="">
          {t.ui.otherProducts}
        </p>
        <div className="next-grid">
          {items.map((p, i) => (
            <Link
              href={p.href}
              className={`card card--lift next-card tone-${TONES[p.key] ?? 'brand'}`}
              key={p.key}
              data-rv=""
              style={stagger(i)}
            >
              <div className="next-top">
                <img src={p.logo} alt={p.name} />
                <span className="next-code">{p.code}</span>
              </div>
              <h3 className="h3">{p.title}</h3>
              <p>{p.desc}</p>
              <span className="tlink">
                {t.ui.learnMore}
                <Icon name="arrow" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The remaining service lines, as onward links at the end of a service page. */
export function OtherServices({ current }: { current: string }) {
  const { t } = useLanguage();
  const items = t.servicesPage.cards.filter((c) => c.key !== current);
  return (
    <section className="section section--tight">
      <div className="container">
        <p className="eyebrow" data-rv="">
          {t.ui.otherServices}
        </p>
        <div className="next-grid next-grid--3">
          {items.map((c, i) => (
            <Link
              href={c.href}
              className={`card card--lift next-card tone-${TONES[c.key] ?? 'brand'}`}
              key={c.key}
              data-rv=""
              style={stagger(i)}
            >
              <div className="next-top">
                <span className="icon-tile">
                  <Icon name={c.icon as IconName} />
                </span>
                {!c.ready && <span className="chip chip--amber">{t.servicesPage.soonBadge}</span>}
              </div>
              <h3 className="h3">{c.label}</h3>
              <p>{c.desc}</p>
              <span className="tlink">
                {t.ui.learnMore}
                <Icon name="arrow" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

type ServiceFrameProps = {
  /** `key` of the service line: sets the accent tone and is left out of the onward links. */
  current: string;
  seo: { title: string; description: string };
  cta: { title: string; text: string; btn: string };
  children: ReactNode;
};

/** Shared frame of the service pages: tone, onward links and closing call to action. */
export function ServiceFrame({ current, seo, cta, children }: ServiceFrameProps) {
  return (
    <>
      <Seo title={seo.title} description={seo.description} />
      <Layout>
        <div className={`tone-${TONES[current] ?? 'brand'}`}>
          {children}
          <OtherServices current={current} />
          <CtaBand title={cta.title} text={cta.text} btn={cta.btn} />
        </div>
      </Layout>
    </>
  );
}

export type PricePackage = {
  key: string;
  name: string;
  price: string;
  term: string;
  desc: string;
  gets: readonly string[];
  cta: string;
  featured: boolean;
  featuredLabel: string;
};

export function PriceCard({ pkg, index = 0 }: { pkg: PricePackage; index?: number }) {
  return (
    <article
      className={`card card--lift price-card${pkg.featured ? ' price-card--featured' : ''}`}
      data-rv=""
      style={stagger(index)}
    >
      <div className="price-top">
        <span className="price-name">{pkg.name}</span>
        {pkg.featured && <span className="chip chip--accent">{pkg.featuredLabel}</span>}
      </div>
      <p className="price-value">
        <Price text={pkg.price} />
      </p>
      <p className="price-term">{pkg.term}</p>
      <p className="price-desc">{pkg.desc}</p>
      <ul className="checks">
        {pkg.gets.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Link className={`btn ${pkg.featured ? 'btn-primary' : 'btn-ghost'} btn-block`} href="/contact">
        {pkg.cta}
        <Icon name="arrow" className="arr" />
      </Link>
    </article>
  );
}
