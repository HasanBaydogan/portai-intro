import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import Globe from '@/components/Globe';
import DepartureBoard from '@/components/DepartureBoard';
import BoardingPass from '@/components/BoardingPass';
import { ContactForm } from '@/components/SiteForms';
import { Icon, type IconName } from '@/components/Icons';
import { CountUp, Rich, Runway, SectionHead, nb, stagger } from '@/components/ui';
import { ExportMock, ScoreRing } from '@/components/mocks/ExportMocks';
import { RfqMock } from '@/components/mocks/FlyMocks';
import { EmailFlowMock } from '@/components/mocks/ErpMocks';
import {
  AiVisual,
  CommerceVisual,
  HardwareVisual,
  ProductVisual,
} from '@/components/mocks/ServiceVisuals';
import { useLanguage } from '@/lib/LanguageContext';
import { partnerLogos } from '@/lib/partnerLogos';

const SERVICE_VISUALS: Record<string, ReactNode> = {
  ai: <AiVisual />,
  'digital-product': <ProductVisual />,
  'e-commerce': <CommerceVisual />,
  hardware: <HardwareVisual />,
};

type ShowcaseProps = {
  id: string;
  tone: 'brand' | 'amber' | 'violet';
  reverse?: boolean;
  logo: string;
  logoAlt: string;
  tag: string;
  badge?: string;
  title: string;
  desc: string;
  bullets: readonly string[];
  footer: ReactNode;
  cta: string;
  href: string;
  external: { label: string; href: string };
  visual: ReactNode;
};

function Showcase({
  id,
  tone,
  reverse,
  logo,
  logoAlt,
  tag,
  badge,
  title,
  desc,
  bullets,
  footer,
  cta,
  href,
  external,
  visual,
}: ShowcaseProps) {
  return (
    <article className={`showcase tone-${tone}${reverse ? ' showcase--rev' : ''}`} id={id}>
      <div className="showcase-copy" data-rv="">
        <div className="showcase-brand">
          <img src={logo} alt={logoAlt} />
          <span className="chip">{tag}</span>
          {badge && <span className="chip chip--violet">{badge}</span>}
        </div>
        <h3 className="h2 showcase-title">
          <Rich text={title} />
        </h3>
        <p className="showcase-desc">{desc}</p>
        <ul className="checks">
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        {footer}
        <div className="btn-row">
          <Link className="btn btn-primary" href={href}>
            {cta}
            <Icon name="arrow" className="arr" />
          </Link>
          <a className="btn btn-ghost" href={external.href} target="_blank" rel="noopener noreferrer">
            {external.label}
            <Icon name="arrowUp" className="arr-up" />
          </a>
        </div>
      </div>
      <div className="showcase-visual" data-rv="scale">
        {visual}
      </div>
    </article>
  );
}

function MiniStats({ items }: { items: readonly { value: string; label: string }[] }) {
  return (
    <dl className="showcase-stats">
      {items.map((s) => (
        <div key={s.label}>
          <dt>
            <CountUp text={s.value} />
          </dt>
          <dd>{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function Home() {
  const { language, t } = useLanguage();
  const [openWhy, setOpenWhy] = useState<number | null>(0);
  const h = t.home;
  const locale = language === 'tr' ? 'tr-TR' : 'en-GB';
  const [exportNav, flyNav, erpNav] = t.productsNav.items;

  return (
    <>
      <Seo title={t.headTitle} description={t.meta.home} />

      <Layout>
        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="hero-bg" aria-hidden />

          <div className="hero-globe">
            <Globe className="hero-canvas" label={h.globeAria} originLabel={h.legend.origin} />

            <div className="hero-float hero-float--score" aria-hidden>
              <ScoreRing score={92} size={60} />
              <div>
                <p className="hf-k">{h.float.scoreLabel}</p>
                <p className="hf-t">{h.float.scoreMarket}</p>
                <p className="hf-s">{h.float.scoreNote}</p>
              </div>
            </div>

            <div className="hero-float hero-float--rfq" aria-hidden>
              <span className="hf-icon">
                <Icon name="doc" />
              </span>
              <div>
                <p className="hf-k">
                  {h.float.rfqLabel} · {h.float.rfqMeta}
                </p>
                <p className="hf-t">
                  <span className="dot dot--pulse" />
                  {h.float.rfqState}
                </p>
              </div>
              <span className="hf-time">{h.float.rfqTime}</span>
            </div>
          </div>

          <div className="container-wide hero-inner">
            <div className="hero-copy">
              <Link className="hero-pill" href={h.pill.href}>
                <span className="chip chip--brand">{h.pill.label}</span>
                <span>{h.pill.text}</span>
                <Icon name="arrow" />
              </Link>

              <h1 className="display hero-title">
                <Rich text={h.title} />
              </h1>

              <p className="lead hero-lead">{nb(h.lead)}</p>

              <div className="btn-row hero-cta">
                <a className="btn btn-primary btn-lg" href="#products">
                  {h.cta1}
                  <Icon name="arrow" className="arr" />
                </a>
                <Link className="btn btn-ghost btn-lg" href="/contact">
                  {h.cta2}
                </Link>
              </div>

              <ul className="hero-legend" aria-hidden>
                <li>
                  <i className="is-trade" />
                  {h.legend.trade}
                </li>
                <li>
                  <i className="is-air" />
                  {h.legend.air}
                </li>
                <li className="hero-legend-drag">
                  <Icon name="globe" />
                  {h.legend.drag}
                </li>
              </ul>
            </div>
          </div>

          <div className="container-wide hero-foot">
            <dl className="hero-stats">
              {h.stats.map((s) => (
                <div key={s.label}>
                  <dt>
                    <CountUp text={s.value} />
                  </dt>
                  <dd>
                    {s.label}
                    <small>{s.source}</small>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- Partners ---------- */}
        <section className="logos" aria-label={t.hero.partnersMarquee.aria}>
          <div className="container-wide logos-inner">
            <p className="logos-label">{t.hero.partnersMarquee.label}</p>
            <div className="marquee">
              <div className="marquee-track">
                {[0, 1].map((copy) => (
                  <ul className="marquee-list" key={copy} aria-hidden={copy === 1}>
                    {partnerLogos.map((logo) => (
                      <li key={`${copy}-${logo.name}`}>
                        <a
                          className="logos-item"
                          href={logo.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={logo.name}
                          tabIndex={copy === 1 ? -1 : undefined}
                        >
                          {logo.src ? (
                            <img
                              src={logo.src}
                              alt={logo.name}
                              className={logo.mono ? 'is-mono' : undefined}
                              loading="lazy"
                            />
                          ) : (
                            <span>{logo.name}</span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Departures board ---------- */}
        <section className="section" id="departures">
          <div className="container">
            <SectionHead
              split
              index="01"
              eyebrow={h.board.eyebrow}
              title={h.board.title}
              lead={h.board.lead}
            />
            <DepartureBoard
              heading={h.board.heading}
              headingAlt={h.board.headingAlt}
              hint={h.board.hint}
              cols={h.board.cols}
              rows={h.board.rows}
              locale={locale}
            />
          </div>
        </section>

        {/* ---------- Products ---------- */}
        <section className="section section--alt" id="products">
          <div className="container">
            <SectionHead
              center
              index="02"
              eyebrow={h.productsSec.eyebrow}
              title={h.productsSec.title}
              lead={h.productsSec.lead}
            />
          </div>

          <div className="container-wide showcase-list">
            <Showcase
              id="export-ai"
              tone="brand"
              logo={exportNav.logo}
              logoAlt={exportNav.name}
              tag={h.showcase.exportAi.tag}
              title={h.showcase.exportAi.title}
              desc={h.showcase.exportAi.desc}
              bullets={h.showcase.exportAi.bullets}
              footer={<MiniStats items={h.showcase.exportAi.stats} />}
              cta={h.showcase.exportAi.cta}
              href={exportNav.href}
              external={{ label: h.showcase.exportAi.external, href: 'https://exportai.tr/' }}
              visual={<ExportMock compact />}
            />
            <Showcase
              id="fly-ai"
              tone="amber"
              reverse
              logo={flyNav.logo}
              logoAlt={flyNav.name}
              tag={h.showcase.flyAi.tag}
              title={h.showcase.flyAi.title}
              desc={h.showcase.flyAi.desc}
              bullets={h.showcase.flyAi.bullets}
              footer={<MiniStats items={h.showcase.flyAi.stats} />}
              cta={h.showcase.flyAi.cta}
              href={flyNav.href}
              external={{ label: h.showcase.flyAi.external, href: 'https://test.flyai.tr/' }}
              visual={<RfqMock compact />}
            />
            <Showcase
              id="partners"
              tone="violet"
              logo={erpNav.logo}
              logoAlt={erpNav.name}
              tag={h.showcase.erpAero.tag}
              badge={h.showcase.erpAero.badge}
              title={h.showcase.erpAero.title}
              desc={h.showcase.erpAero.desc}
              bullets={h.showcase.erpAero.bullets}
              footer={
                <ol className="showcase-flow">
                  {t.partners.processSteps.map((step) => (
                    <li key={step.title}>{step.title}</li>
                  ))}
                </ol>
              }
              cta={h.showcase.erpAero.cta}
              href={erpNav.href}
              external={{ label: h.showcase.erpAero.external, href: 'https://erp.aero/' }}
              visual={<EmailFlowMock compact />}
            />
          </div>
        </section>

        {/* ---------- Services ---------- */}
        <section className="section" id="services">
          <div className="container">
            <SectionHead
              split
              index="03"
              eyebrow={h.servicesSec.eyebrow}
              title={h.servicesSec.title}
              lead={h.servicesSec.lead}
            >
              <Link className="tlink" href="/services" style={{ marginTop: 18 }}>
                {h.servicesSec.cta}
                <Icon name="arrow" />
              </Link>
            </SectionHead>

            <div className="bento">
              {t.servicesPage.cards.map((card, i) => (
                <Link
                  href={card.href}
                  className={`card card--lift bento-card bento-card--${card.key}`}
                  key={card.key}
                  data-rv=""
                  style={stagger(i % 2)}
                >
                  <div className="bento-visual">{SERVICE_VISUALS[card.key]}</div>
                  <div className="bento-body">
                    <div className="bento-top">
                      <span className="icon-tile">
                        <Icon name={card.icon as IconName} />
                      </span>
                      <span className="eyebrow eyebrow--plain">{card.label}</span>
                      {!card.ready && (
                        <span className="chip chip--amber">{t.servicesPage.soonBadge}</span>
                      )}
                    </div>
                    <h3 className="h3">{card.title}</h3>
                    <p className="bento-desc">{card.desc}</p>
                    <ul className="bento-tags">
                      {card.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <span className="tlink">
                      {t.servicesPage.cardCta}
                      <Icon name="arrow" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Why AI PORT ---------- */}
        <section className="section section--alt" id="why">
          <span id="advantages" className="anchor" />
          <div className="container why">
            <div className="why-side" data-rv="">
              <p className="eyebrow">
                <span className="idx">04</span>
                {h.why.eyebrow}
              </p>
              <h2 className="h2">
                <Rich text={h.why.title} />
              </h2>
              <div className="why-stat">
                <span className="why-stat-v">
                  <CountUp text={h.why.statValue} />
                </span>
                <p>{h.why.statText}</p>
              </div>
            </div>

            <div className="faq why-list" data-rv="">
              {t.advantages.items.map((item, i) => {
                const isOpen = openWhy === i;
                return (
                  <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.title}>
                    <h3 style={{ margin: 0 }}>
                      <button
                        type="button"
                        className="faq-q"
                        aria-expanded={isOpen}
                        onClick={() => setOpenWhy(isOpen ? null : i)}
                      >
                        <span className="why-q">
                          <span className="why-n">{String(i + 1).padStart(2, '0')}</span>
                          {item.title}
                        </span>
                        <span className="faq-icon">
                          <Icon name="plus" />
                        </span>
                      </button>
                    </h3>
                    <div className="faq-a" {...(isOpen ? {} : { inert: '' as unknown as boolean })}>
                      <div>
                        <p className="why-a">{item.full}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section className="section" id="contact">
          <div className="container contact-grid">
            <div className="contact-side" data-rv="">
              <p className="eyebrow">
                <span className="idx">05</span>
                {h.contactSec.eyebrow}
              </p>
              <h2 className="h2">
                <Rich text={h.contactSec.title} />
              </h2>
              <p className="lead">{nb(t.contact.formLead)}</p>
              <BoardingPass />
            </div>
            <div className="card card-pad contact-card" data-rv="scale">
              <ContactForm
                labels={t.contact}
                defaultSubject={language === 'tr' ? 'Demo / İletişim' : 'Demo / Contact'}
              />
            </div>
          </div>
          <div className="container contact-runway">
            <Runway />
          </div>
        </section>
      </Layout>
    </>
  );
}
