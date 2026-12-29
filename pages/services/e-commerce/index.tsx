import Link from 'next/link';
import { Icon } from '@/components/Icons';
import { Rich, SectionHead, nb, stagger } from '@/components/ui';
import { PageHero, PriceCard, ServiceFrame, useFlightStrip } from '@/components/page';
import { BrowserShot, StudioMock } from '@/components/mocks/ServiceVisuals';
import { useLanguage } from '@/lib/LanguageContext';

const host = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

export default function ECommercePage() {
  const { t } = useLanguage();
  const p = t.eCommercePage;
  const x = t.ecomX;
  const s = t.aiContentX;
  const label = t.megaServices.lines[2].label;
  const strip = useFlightStrip('/services/e-commerce');

  return (
    <ServiceFrame
      current="e-commerce"
      seo={{ title: p.headTitle, description: t.meta.eCommerce }}
      cta={{ title: p.ctaTitle, text: p.ctaText, btn: p.ctaBtn }}
    >
      <PageHero
        crumbs={[{ label: t.ui.services, href: '/services' }, { label }]}
        chips={<span className="chip chip--accent">{label}</span>}
        title={x.heroTitle}
        lead={p.heroLead}
        strip={strip}
        actions={
          <>
            <Link className="btn btn-primary btn-lg" href="/contact">
              {p.heroCta}
              <Icon name="arrow" className="arr" />
            </Link>
            <Link className="btn btn-ghost btn-lg" href="#packages">
              {p.heroSecondary}
            </Link>
          </>
        }
        visual={
          <div className="shots">
            {p.refs.map((ref, i) => (
              <a
                className={`shots-item shots-item--${i}`}
                href={ref.href}
                target="_blank"
                rel="noopener noreferrer"
                key={ref.key}
                aria-label={`${ref.name}: ${ref.cta}`}
              >
                <BrowserShot src={ref.image} alt={ref.imageAlt} url={host(ref.href)} />
              </a>
            ))}
            <span className="chip chip--green shots-live">
              <i className="dot dot--pulse" />
              {x.liveBadge}
            </span>
          </div>
        }
      />

      <section className="section" id="packages">
        <div className="container">
          <SectionHead
            center
            index="01"
            eyebrow={p.packagesLabel}
            title={p.packagesTitle}
            lead={p.packagesLead}
          />
          <div className="price-grid">
            {p.packages.map((pkg, i) => (
              <PriceCard pkg={pkg} index={i} key={pkg.key} />
            ))}
          </div>

          <div className="callout" data-rv="">
            <div>
              <span className="chip chip--amber">{p.requiredLabel}</span>
              <h3 className="h3">{p.requiredTitle}</h3>
              <p className="callout-price">{p.requiredPrice}</p>
            </div>
            <div>
              <p>{p.requiredText}</p>
              <ul className="checks">
                {p.requiredItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="note" data-rv="">
            {p.priceNote}
          </p>
        </div>
      </section>

      <section className="section section--alt" id="references">
        <div className="container">
          <SectionHead split index="02" eyebrow={p.refsLabel} title={p.refsTitle} lead={p.refsLead} />
          <div className="grid-2">
            {p.refs.map((ref, i) => (
              <a
                className="card card--lift ref"
                href={ref.href}
                target="_blank"
                rel="noopener noreferrer"
                key={ref.key}
                data-rv=""
                style={stagger(i)}
              >
                <BrowserShot src={ref.image} alt={ref.imageAlt} url={host(ref.href)} />
                <div className="ref-body">
                  <div className="ref-top">
                    <span className="fcard-kicker">{ref.sector}</span>
                    <span className="chip chip--green">
                      <i className="dot dot--pulse" />
                      {x.liveBadge}
                    </span>
                  </div>
                  <h3 className="h3">{ref.name}</h3>
                  <p>{ref.desc}</p>
                  <span className="tlink">
                    {ref.cta}
                    <Icon name="arrowUp" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="ai-content">
        <div className="container-wide">
          <div className="addon" data-rv="scale">
            <div className="addon-copy">
              <span className="chip chip--accent">{p.aiLabel}</span>
              <h2 className="h2">
                <Rich text={p.aiTitle} />
              </h2>
              <p className="lead">{nb(p.aiText)}</p>
              <ul className="checks">
                {p.aiBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className="btn btn-primary" href="/services/e-commerce/ai-content">
                {p.aiCta}
                <Icon name="arrow" className="arr" />
              </Link>
            </div>
            <div className="addon-visual">
              <StudioMock raw={s.studioRaw} studio={s.studioOut} variants={s.studioVariants} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="requirements">
        <div className="container prep">
          <div data-rv="">
            <p className="eyebrow">
              <span className="idx">03</span>
              {x.reqEyebrow}
            </p>
            <h2 className="h2">{p.reqTitle}</h2>
            <p className="lead">{nb(p.reqLead)}</p>
            <ul className="checks prep-list">
              {p.reqItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <aside className="card card-pad prep-out" data-rv="" style={stagger(1)}>
            <p className="eyebrow eyebrow--plain">{x.scopeEyebrow}</p>
            <h3 className="h3">{p.outScopeTitle}</h3>
            <ul className="dashes">
              {p.outScopeItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </ServiceFrame>
  );
}
