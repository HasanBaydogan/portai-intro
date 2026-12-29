import type { ReactElement } from 'react';
import Link from 'next/link';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import { Icon, type IconName } from '@/components/Icons';
import { CtaBand, SectionHead, nb, stagger } from '@/components/ui';
import { PageHero, TONES } from '@/components/page';
import { AiVisual, CommerceVisual, HardwareVisual, ProductVisual } from '@/components/mocks/ServiceVisuals';
import { useLanguage } from '@/lib/LanguageContext';

const VISUALS: Record<string, ReactElement> = {
  ai: <AiVisual />,
  'digital-product': <ProductVisual />,
  'e-commerce': <CommerceVisual />,
  hardware: <HardwareVisual />,
};

export default function ServicesPage() {
  const { t } = useLanguage();
  const p = t.servicesPage;
  const x = t.servicesX;
  const flights = t.home.board.rows;

  const lines = p.cards.map((card) => ({
    card,
    flight: flights.find((r) => r.href === card.href),
    links: t.megaServices.lines.find((l) => l.key === card.key)?.items ?? [],
  }));

  return (
    <>
      <Seo title={p.headTitle} description={t.meta.services} />

      <Layout>
        <PageHero
          crumbs={[{ label: t.ui.services }]}
          title={x.heroTitle}
          lead={p.heroLead}
          actions={
            <>
              <Link className="btn btn-primary btn-lg" href="/contact">
                {p.heroCta}
                <Icon name="arrow" className="arr" />
              </Link>
              <Link className="btn btn-ghost btn-lg" href="/#products">
                {p.heroSecondary}
              </Link>
            </>
          }
          visual={
            <nav className="gates" aria-label={x.terminal}>
              <p className="gates-head">
                <Icon name="plane" />
                {x.terminal}
              </p>
              <ul>
                {lines.map(({ card, flight }) => (
                  <li key={card.key}>
                    <a className={`gate tone-${TONES[card.key] ?? 'brand'}`} href={`#${card.key}`}>
                      <span className="gate-no">{flight?.gate}</span>
                      <span className="icon-tile">
                        <Icon name={card.icon as IconName} />
                      </span>
                      <span className="gate-name">{card.label}</span>
                      <span className="gate-meta">
                        <span>{flight?.code}</span>
                        <span className={`gate-status${card.ready ? ' on' : ''}`}>
                          <i className="dot" />
                          {flight?.status}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          }
        />

        <section className="section" id="lines">
          <div className="container">
            <SectionHead split index="01" eyebrow={x.linesEyebrow} title={p.cardsTitle} lead={p.cardsLead} />
          </div>

          <div className="container-wide lines">
            {lines.map(({ card, flight, links }, i) => (
              <article
                className={`card line tone-${TONES[card.key] ?? 'brand'}${i % 2 ? ' line--rev' : ''}`}
                id={card.key}
                key={card.key}
                data-rv=""
              >
                <div className="line-copy">
                  <div className="line-top">
                    <span className="icon-tile">
                      <Icon name={card.icon as IconName} />
                    </span>
                    <span className="line-label">{card.label}</span>
                    <span className="line-code">
                      {flight?.code} · {flight?.gate}
                    </span>
                    {!card.ready && <span className="chip chip--amber">{p.soonBadge}</span>}
                  </div>
                  <h3 className="h2 line-title">{card.title}</h3>
                  <p className="lead">{nb(card.desc)}</p>
                  <ul className="line-links">
                    {links.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href}>
                          {link.label}
                          <Icon name="arrow" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link className="btn btn-ghost" href={card.href}>
                    {p.cardCta}
                    <Icon name="arrow" className="arr" />
                  </Link>
                </div>
                <Link className="line-visual" href={card.href} tabIndex={-1} aria-hidden>
                  {VISUALS[card.key]}
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="section section--alt" id="model">
          <div className="container">
            <SectionHead index="02" eyebrow={x.modelEyebrow} title={x.modelTitle} />
            <ol className="waypoints" data-rv="fade">
              {x.model.map((step, i) => (
                <li key={step.title} style={stagger(i)}>
                  <span className="waypoints-n">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="h3">{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CtaBand title={p.ctaTitle} text={p.ctaText} btn={p.ctaBtn} />
      </Layout>
    </>
  );
}
