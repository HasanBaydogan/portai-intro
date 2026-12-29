import Link from 'next/link';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import { Icon, type IconName } from '@/components/Icons';
import { CtaBand, SectionHead, nb, stagger } from '@/components/ui';
import { Frame, OtherProducts, PageHero, useFlightStrip } from '@/components/page';
import { EliaMock, EmailFlowMock } from '@/components/mocks/ErpMocks';
import { useLanguage } from '@/lib/LanguageContext';
import { trimArrow } from '@/lib/text';

const EXTERNAL = 'https://erp.aero/';
const FLOW_ICONS: IconName[] = ['mail', 'cloud', 'doc', 'bell'];
const PARTNER_ICONS: IconName[] = ['spark', 'route', 'shield'];

export default function ErpAeroPage() {
  const { t } = useLanguage();
  const e = t.partners;
  const p = t.erpPage;
  const nav = t.productsNav.items[2];
  const strip = useFlightStrip(nav.href);
  const [rfq, vendor, elia] = e.features;

  return (
    <>
      <Seo title={`${nav.name} — ${nav.title} | AI PORT`} description={t.meta.erpAero} />

      <Layout>
        <div className="tone-violet">
          <PageHero
            bg="/assets/media/erp-runway.webp"
            crumbs={[{ label: t.ui.products, href: '/#products' }, { label: p.crumb }]}
            logo={{ src: nav.logo, alt: e.logoAlt }}
            chips={<span className="chip chip--violet">{e.badge}</span>}
            title={p.heroTitle}
            lead={e.lead}
            strip={strip}
            actions={
              <>
                <Link className="btn btn-primary btn-lg" href="/contact">
                  {e.ctaBtn}
                  <Icon name="arrow" className="arr" />
                </Link>
                <a className="btn btn-ghost btn-lg" href={EXTERNAL} target="_blank" rel="noopener noreferrer">
                  {trimArrow(e.ctaExternal)}
                  <Icon name="arrowUp" className="arr-up" />
                </a>
              </>
            }
          />

          <section className="section" id="platform">
            <div className="container split">
              <div className="split-copy" data-rv="">
                <p className="eyebrow">
                  <span className="idx">01</span>
                  {p.productEyebrow}
                </p>
                <h2 className="h2">{e.productTitle}</h2>
                <p className="lead">{nb(e.productLead)}</p>
              </div>
              <div data-rv="scale">
                <Frame src="/assets/media/erp-overview.webp" alt={e.productVisualAlt} ratio="940 / 582" />
              </div>
            </div>
          </section>

          <section className="section section--alt" id="features">
            <div className="container">
              <SectionHead center index="02" eyebrow={p.featuresEyebrow} title={p.featuresTitle} />
            </div>

            <div className="container-wide rows">
              <div className="row">
                <div className="row-copy" data-rv="">
                  <span className="row-n">01</span>
                  <h3 className="h2 row-title">{rfq.title}</h3>
                  <p className="lead">{nb(rfq.desc)}</p>
                </div>
                <div className="row-visual" data-rv="scale">
                  <EmailFlowMock />
                  <p className="row-tag">{t.ui.illustrative}</p>
                </div>
              </div>

              <div className="row row--rev">
                <div className="row-copy" data-rv="">
                  <span className="row-n">02</span>
                  <h3 className="h2 row-title">{vendor.title}</h3>
                  <p className="lead">{nb(vendor.desc)}</p>
                </div>
                <div className="row-visual" data-rv="scale">
                  <Frame src={vendor.image} alt={vendor.imageAlt} ratio="940 / 582" />
                </div>
              </div>

              <div className="row">
                <div className="row-copy" data-rv="">
                  <span className="row-n">03</span>
                  <h3 className="h2 row-title">{elia.title}</h3>
                  <p className="lead">{nb(elia.desc)}</p>
                </div>
                <div className="row-visual" data-rv="scale">
                  <Frame src={elia.image} alt={elia.imageAlt} ratio="940 / 582" className="frame-wrap--elia">
                    <EliaMock />
                  </Frame>
                  <p className="row-tag">{t.ui.illustrative}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="section" id="process">
            <div className="container">
              <SectionHead index="03" eyebrow={p.processEyebrow} title={e.processTitle} />
              <div className="chain" role="list" aria-label={e.processAlt}>
                {e.processSteps.map((step, i) => (
                  <div className="chain-step" role="listitem" key={step.title} data-rv="" style={stagger(i)}>
                    <span className="icon-tile">
                      <Icon name={FLOW_ICONS[i % FLOW_ICONS.length]} />
                    </span>
                    <p className="chain-kicker">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="h4">{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="section section--alt" id="partnership">
            <div className="container">
              <SectionHead split index="04" eyebrow={p.partnerEyebrow} title={p.partnerTitle} lead={e.lead} />
              <div className="grid-3">
                {p.partnerItems.map((item, i) => (
                  <div className="card card-pad" key={item.title} data-rv="" style={stagger(i)}>
                    <span className="icon-tile">
                      <Icon name={PARTNER_ICONS[i % PARTNER_ICONS.length]} />
                    </span>
                    <h3 className="h3" style={{ marginTop: 22 }}>
                      {item.title}
                    </h3>
                    <p className="muted" style={{ marginTop: 10 }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <OtherProducts current="erp-aero" />

          <CtaBand
            title={p.ctaTitle}
            text={p.ctaText}
            btn={e.ctaBtn}
            secondary={{ label: trimArrow(e.ctaExternal), href: EXTERNAL, external: true }}
          />
        </div>
      </Layout>
    </>
  );
}
