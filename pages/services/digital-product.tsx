import Link from 'next/link';
import { Icon } from '@/components/Icons';
import { SectionHead, stagger } from '@/components/ui';
import { PageHero, ServiceFrame, useFlightStrip } from '@/components/page';
import { ClimbMock } from '@/components/mocks/ServiceVisuals';
import { useLanguage } from '@/lib/LanguageContext';

export default function DigitalProductPage() {
  const { t } = useLanguage();
  const p = t.digitalProductPage;
  const x = t.digitalX;
  const strip = useFlightStrip('/services/digital-product');

  return (
    <ServiceFrame
      current="digital-product"
      seo={{ title: p.headTitle, description: t.meta.digitalProduct }}
      cta={{ title: p.ctaTitle, text: p.ctaText, btn: p.ctaBtn }}
    >
      <PageHero
        crumbs={[{ label: t.ui.services, href: '/services' }, { label: t.nav.digitalProduct }]}
        chips={<span className="chip chip--accent">{t.nav.digitalProduct}</span>}
        title={x.heroTitle}
        lead={p.heroLead}
        strip={strip}
        actions={
          <>
            <Link className="btn btn-primary btn-lg" href="/contact">
              {p.heroCta}
              <Icon name="arrow" className="arr" />
            </Link>
            <Link className="btn btn-ghost btn-lg" href="#stages">
              {p.stagesTitle}
            </Link>
          </>
        }
        visual={
          <ClimbMock stages={p.stages.map((s) => s.title)} label={p.stagesTitle} caption={x.stagesEyebrow} />
        }
      />

      <section className="section section--tight" aria-label={x.psEyebrow}>
        <div className="container">
          <div className="ps">
            <article className="card ps-card" data-rv="">
              <span className="chip">{p.problemLabel}</span>
              <h2 className="h3">{p.problemTitle}</h2>
              <p>{p.problemText}</p>
            </article>
            <span className="ps-arrow" aria-hidden>
              <Icon name="arrow" />
            </span>
            <article className="card ps-card ps-card--accent" data-rv="" style={stagger(1)}>
              <span className="chip chip--accent">{p.solutionLabel}</span>
              <h2 className="h3">{p.solutionTitle}</h2>
              <p>{p.solutionText}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="stages">
        <div className="container">
          <SectionHead index="01" eyebrow={x.stagesEyebrow} title={p.stagesTitle} />
          <div className="grid-2">
            {p.stages.map((stage, i) => (
              <article className="card stage" key={stage.title} data-rv="" style={stagger(i % 2)}>
                <span className="stage-n" aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="h3">{stage.title}</h3>
                <p className="stage-desc">{stage.desc}</p>
                <div className="stage-team">
                  <span className="icon-tile">
                    <Icon name="users" />
                  </span>
                  <div>
                    <p className="stage-team-k">{stage.teamTitle}</p>
                    <p>{stage.teamDesc}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="process">
        <div className="container">
          <SectionHead split index="02" eyebrow={x.processEyebrow} title={p.processTitle} lead={p.processLead} />
          <div className="steps">
            {p.process.map((step, i) => (
              <div className="step" key={step.title} data-rv="" style={stagger(i)}>
                <h3 className="h3">{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ServiceFrame>
  );
}
