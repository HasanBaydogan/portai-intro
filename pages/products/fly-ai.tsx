import Link from 'next/link';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import { Icon } from '@/components/Icons';
import { CtaBand, SectionHead, Stats } from '@/components/ui';
import { FeatureCard, OtherProducts, PageHero, useFlightStrip } from '@/components/page';
import { ChainMock, MarginMock, NetworkMock, PartsMock, RfqMock } from '@/components/mocks/FlyMocks';
import { useLanguage } from '@/lib/LanguageContext';

const EXTERNAL = 'https://test.flyai.tr/';
const MINIS = [<PartsMock key="p" />, <MarginMock key="m" />, <NetworkMock key="n" />];

export default function FlyAiPage() {
  const { t } = useLanguage();
  const f = t.flySection;
  const p = t.flyPage;
  const nav = t.productsNav.items[1];
  const strip = useFlightStrip(nav.href);
  const stats = t.hero.flyCard.stats.map((s) => ({ value: s.value, label: s.label }));

  return (
    <>
      <Seo title={`${nav.name} — ${nav.title} | AI PORT`} description={t.meta.flyAi} />

      <Layout>
        <div className="tone-amber">
          <PageHero
            crumbs={[{ label: t.ui.products, href: '/#products' }, { label: p.crumb }]}
            logo={{ src: nav.logo, alt: nav.name }}
            chips={<span className="chip">{t.home.showcase.flyAi.tag}</span>}
            title={p.heroTitle}
            lead={f.lead}
            strip={strip}
            actions={
              <>
                <Link className="btn btn-primary btn-lg" href="/contact">
                  {f.ctaBtn}
                  <Icon name="arrow" className="arr" />
                </Link>
                <a className="btn btn-ghost btn-lg" href={EXTERNAL} target="_blank" rel="noopener noreferrer">
                  {p.external}
                  <Icon name="arrowUp" className="arr-up" />
                </a>
              </>
            }
            visual={<RfqMock />}
          />

          <section className="section--tight" aria-label={nav.name}>
            <div className="container">
              <Stats items={stats} />
            </div>
          </section>

          <section className="section section--alt" id="features">
            <div className="container">
              <SectionHead
                center
                index="01"
                eyebrow={p.featuresEyebrow}
                title={p.featuresTitle}
                lead={p.featuresLead}
              />
              <div className="grid-3">
                {f.cards.map((card, i) => (
                  <FeatureCard key={card.title} index={i} visual={MINIS[i]} title={card.title} desc={card.desc} />
                ))}
              </div>
            </div>
          </section>

          <section className="section" id="flow">
            <div className="container">
              <SectionHead split index="02" eyebrow={p.chainEyebrow} title={p.chainTitle} lead={p.chainLead} />
              <ChainMock />
            </div>
          </section>

          <section className="section section--tight" id="why">
            <div className="container-wide">
              <div className="band" data-rv="scale">
                <img
                  className="band-bg"
                  src="/assets/media/fly-ai.webp"
                  alt=""
                  aria-hidden
                  loading="lazy"
                  width={1400}
                  height={933}
                />
                <div className="band-copy">
                  <p className="eyebrow">
                    <span className="idx">03</span>
                    {p.whyEyebrow}
                  </p>
                  <h2 className="h2">{f.whyTitle}</h2>
                  <ul className="checks">
                    {f.whyItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <Link className="glass band-pair tone-brand" href="/products/export-ai">
                  <img src="/assets/brand/export-ai.webp" alt="Export AI" />
                  <span>
                    <b>{p.pairTitle}</b>
                    {p.pairText}
                  </span>
                  <span className="tlink">
                    {p.pairCta}
                    <Icon name="arrow" />
                  </span>
                </Link>
              </div>
            </div>
          </section>

          <OtherProducts current="fly-ai" />

          <CtaBand
            title={p.ctaTitle}
            text={p.ctaText}
            btn={f.ctaBtn}
            secondary={{ label: p.external, href: EXTERNAL, external: true }}
          />
        </div>
      </Layout>
    </>
  );
}
