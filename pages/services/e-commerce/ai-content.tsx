import Link from 'next/link';
import { Icon, type IconName } from '@/components/Icons';
import { SectionHead, stagger } from '@/components/ui';
import { PageHero, PriceCard, ServiceFrame } from '@/components/page';
import { StudioMock } from '@/components/mocks/ServiceVisuals';
import { useLanguage } from '@/lib/LanguageContext';
import { capFirst } from '@/lib/text';

export default function AiContentPage() {
  const { t, language } = useLanguage();
  const p = t.aiContentPage;
  const x = t.aiContentX;

  return (
    <ServiceFrame
      current="e-commerce"
      seo={{ title: p.headTitle, description: t.meta.aiContent }}
      cta={{ title: p.ctaTitle, text: p.ctaText, btn: p.ctaBtn }}
    >
      <PageHero
        crumbs={[
          { label: t.ui.services, href: '/services' },
          { label: p.parentLabel, href: '/services/e-commerce' },
          { label: p.label },
        ]}
        chips={<span className="chip chip--accent">{p.label}</span>}
        title={x.heroTitle}
        lead={p.heroLead}
        actions={
          <>
            <Link className="btn btn-primary btn-lg" href="/contact">
              {p.heroCta}
              <Icon name="arrow" className="arr" />
            </Link>
            <Link className="btn btn-ghost btn-lg" href="/services/e-commerce#packages">
              {p.heroSecondary}
            </Link>
          </>
        }
        visual={
          <div className="studio-stage">
            <StudioMock raw={x.studioRaw} studio={x.studioOut} variants={x.studioVariants} />
          </div>
        }
      />

      <section className="section" id="what">
        <div className="container">
          <SectionHead split index="01" eyebrow={x.whatEyebrow} title={p.whatTitle} lead={p.whatLead} />
          <div className="grid-4">
            {p.what.map((item, i) => (
              <article className="card card-pad out" key={item.title} data-rv="" style={stagger(i)}>
                <span className="icon-tile">
                  <Icon name={item.icon as IconName} />
                </span>
                <h3 className="h4">{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="how">
        <div className="container">
          <SectionHead split index="02" eyebrow={x.howEyebrow} title={p.howTitle} lead={p.howLead} />
          <div className="steps">
            {p.how.map((step, i) => (
              <div className="step" key={step.title} data-rv="" style={stagger(i)}>
                <h3 className="h3">{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="pricing">
        <div className="container">
          <SectionHead center index="03" eyebrow={p.pricingLabel} title={p.pricingTitle} lead={p.pricingLead} />

          <div className="callout callout--accent" data-rv="">
            <div>
              <h3 className="h3">{p.setupTitle}</h3>
              <p className="callout-price">{p.setupPrice}</p>
            </div>
            <p>{p.setupText}</p>
          </div>

          <div className="subhead" data-rv="">
            <h3 className="h3">{p.packagesTitle}</h3>
            <p>{p.packagesLead}</p>
          </div>

          <div className="price-grid">
            {p.packages.map((pkg, i) => (
              <PriceCard pkg={pkg} index={i} key={pkg.key} />
            ))}
          </div>

          <div className="notes" data-rv="">
            <p className="note">{p.packagesNote}</p>
            <p className="note">{p.priceNote}</p>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="license">
        <div className="container">
          <SectionHead split index="04" eyebrow={x.licenseEyebrow} title={p.licenseTitle} lead={p.licenseLead} />
          <ul className="lic" data-rv="">
            {p.licenses.map((item, i) => {
              const [name, ...rest] = item.split(' — ');
              // the first row carries an "included" chip, so its bracketed note is dropped
              const desc = capFirst(i === 0 ? rest.join(' — ').replace(/\s*\([^)]*\)\s*$/, '') : rest.join(' — '), language);
              return (
                <li key={name}>
                  <span className="lic-n">{String(i + 1).padStart(2, '0')}</span>
                  <b>{name}</b>
                  <span>{desc}</span>
                  {i === 0 && <span className="chip chip--green">{x.included}</span>}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section" id="requirements">
        <div className="container prep">
          <div data-rv="">
            <p className="eyebrow">
              <span className="idx">05</span>
              {x.reqEyebrow}
            </p>
            <h2 className="h2">{p.reqTitle}</h2>
            <ul className="checks prep-list">
              {p.reqItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <aside className="card card-pad prep-out" data-rv="" style={stagger(1)}>
            <span className="icon-tile">
              <Icon name="shield" />
            </span>
            <h3 className="h3">{p.qualityTitle}</h3>
            <p>{p.qualityText}</p>
          </aside>
        </div>
      </section>
    </ServiceFrame>
  );
}
