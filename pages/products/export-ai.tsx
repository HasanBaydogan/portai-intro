import Link from 'next/link';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import { Icon } from '@/components/Icons';
import { CtaBand, Faq, SectionHead, Stats, stagger } from '@/components/ui';
import { FeatureCard, OtherProducts, PageHero, useFlightStrip } from '@/components/page';
import {
  CompareMock,
  ExportMock,
  HsSearchMock,
  LeadsMock,
  ScoreMock,
  ScoreRing,
} from '@/components/mocks/ExportMocks';
import { useLanguage } from '@/lib/LanguageContext';

const EXTERNAL = 'https://exportai.tr/';
const LINKEDIN = 'https://www.linkedin.com/company/exportaitr';
const MINIS = [<ScoreMock key="s" />, <LeadsMock key="l" />, <HsSearchMock key="h" />, <CompareMock key="c" />];

export default function ExportAiPage() {
  const { t } = useLanguage();
  const x = t.exportSection;
  const p = t.exportPage;
  const nav = t.productsNav.items[0];
  const strip = useFlightStrip(nav.href);
  const heroStats = t.hero.exportCard.stats;

  return (
    <>
      <Seo title={`${nav.name} — ${nav.title} | AI PORT`} description={t.meta.exportAi} />

      <Layout>
        <div className="tone-brand">
          <PageHero
            crumbs={[{ label: t.ui.products, href: '/#products' }, { label: p.crumb }]}
            logo={{ src: nav.logo, alt: nav.name }}
            chips={
              <>
                <span className="chip">{t.home.showcase.exportAi.tag}</span>
                <a
                  className="chip chip--link"
                  href={LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Export AI LinkedIn"
                >
                  <Icon name="linkedin" />
                  LinkedIn
                </a>
              </>
            }
            title={p.heroTitle}
            lead={x.lead}
            strip={strip}
            actions={
              <>
                <Link className="btn btn-primary btn-lg" href="/contact">
                  {x.ctaBtn}
                  <Icon name="arrow" className="arr" />
                </Link>
                <a className="btn btn-ghost btn-lg" href={EXTERNAL} target="_blank" rel="noopener noreferrer">
                  {p.external}
                  <Icon name="arrowUp" className="arr-up" />
                </a>
              </>
            }
            visual={
              <div className="hero-media">
                <div className="frame">
                  <img src="/assets/media/export-ai.webp" alt={x.visualAlt} width={1400} height={933} />
                </div>
                <div className="glass hero-media-a" aria-hidden>
                  <ScoreRing score={92} size={64} />
                  <div>
                    <p className="glass-k">{t.home.float.scoreLabel}</p>
                    <p className="glass-t">{t.home.float.scoreMarket}</p>
                    <p className="glass-s">{t.home.float.scoreNote}</p>
                  </div>
                </div>
                <dl className="glass hero-media-b">
                  {heroStats.slice(1, 3).map((s) => (
                    <div key={s.label}>
                      <dt>{s.value}</dt>
                      <dd>{s.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            }
          />

          <section className="section--tight" aria-label={nav.name}>
            <div className="container">
              <Stats items={x.stats} />
            </div>
          </section>

          <section className="section section--alt" id="market">
            <div className="container">
              <SectionHead split index="01" eyebrow={p.mapEyebrow} title={x.mapHeading} lead={x.mapText} />
            </div>
            <div className="container-wide" data-rv="scale">
              <ExportMock />
            </div>
            <div className="container under-grid">
              <ul className="checks" data-rv="">
                {x.mapBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="card card-pad" data-rv="" style={stagger(1)}>
                <p className="eyebrow eyebrow--plain">{x.panelTitle}</p>
                <ul className="tag-list">
                  {x.panelItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="section" id="features">
            <div className="container">
              <SectionHead
                center
                index="02"
                eyebrow={p.featuresEyebrow}
                title={p.featuresTitle}
                lead={p.featuresLead}
              />
              <div className="grid-2">
                {x.features.map((f, i) => (
                  <FeatureCard
                    key={f.title}
                    index={i % 2}
                    visual={MINIS[i]}
                    title={f.title}
                    desc={f.desc}
                    bullets={f.bullets}
                  />
                ))}
              </div>
            </div>
          </section>

          <section className="section section--alt" id="process">
            <div className="container">
              <SectionHead index="03" eyebrow={p.processEyebrow} title={p.processTitle} />
              <div className="steps" data-rv="">
                {x.process.map((s) => (
                  <div className="step" key={s.n}>
                    <h3 className="h3">{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="section" id="overview">
            <div className="container">
              <SectionHead index="04" eyebrow={p.overviewEyebrow} title={p.overviewTitle} />
              <div className="grid-2">
                {x.overview.map((col, i) => (
                  <div className="card card-pad" key={col.title} data-rv="" style={stagger(i)}>
                    <h3 className="h3">{col.title}</h3>
                    <ul className="checks" style={{ marginTop: 22 }}>
                      {col.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="section section--alt" id="faq">
            <div className="container faq-grid">
              <div className="faq-side" data-rv="">
                <p className="eyebrow">
                  <span className="idx">05</span>
                  {p.faqEyebrow}
                </p>
                <h2 className="h2">{x.faqHeading}</h2>
                <div className="trust">
                  <p className="trust-title">
                    <Icon name="shield" />
                    {x.trustTitle}
                  </p>
                  <ul className="dashes">
                    {x.trustItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <Faq items={x.faqs} />
            </div>
          </section>

          <OtherProducts current="export-ai" />

          <CtaBand
            title={x.ctaTitle}
            text={x.ctaText}
            btn={x.ctaBtn}
            secondary={{ label: p.external, href: EXTERNAL, external: true }}
          />
        </div>
      </Layout>
    </>
  );
}
