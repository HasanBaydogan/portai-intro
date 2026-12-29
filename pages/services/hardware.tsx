import Link from 'next/link';
import { Icon, type IconName } from '@/components/Icons';
import { SectionHead, stagger } from '@/components/ui';
import { PageHero, ServiceFrame } from '@/components/page';
import { HardwareVisual } from '@/components/mocks/ServiceVisuals';
import { useLanguage } from '@/lib/LanguageContext';

const AREA_ICONS: IconName[] = ['box', 'cloud', 'flow', 'cpu', 'shield'];

export default function HardwarePage() {
  const { t } = useLanguage();
  const p = t.hardwarePage;
  const x = t.hardwareX;
  const label = t.megaServices.lines[3].label;

  return (
    <ServiceFrame
      current="hardware"
      seo={{ title: p.headTitle, description: t.meta.hardware }}
      cta={{ title: p.ctaTitle, text: p.ctaText, btn: p.ctaBtn }}
    >
      <PageHero
        crumbs={[{ label: t.ui.services, href: '/services' }, { label }]}
        chips={<span className="chip chip--accent">{label}</span>}
        title={x.heroTitle}
        lead={x.heroLead}
        actions={
          <>
            <Link className="btn btn-primary btn-lg" href="/contact">
              {p.heroCta}
              <Icon name="arrow" className="arr" />
            </Link>
            <Link className="btn btn-ghost btn-lg" href="#scope">
              {x.heroSecondary}
            </Link>
          </>
        }
        visual={
          <div className="art-stage">
            <HardwareVisual />
          </div>
        }
      />

      <section className="section" id="scope">
        <div className="container">
          <SectionHead split index="01" eyebrow={x.scopeEyebrow} title={x.areasTitle} lead={x.areasLead} />
          <div className="hw-areas">
            {x.areas.map((area, i) => (
              <article className="card hw-area" key={area.title} data-rv="" style={stagger(i % 3)}>
                <div className="hw-area-top">
                  <span className="icon-tile">
                    <Icon name={AREA_ICONS[i % AREA_ICONS.length]} />
                  </span>
                  <span className="scope-n">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="h3">{area.title}</h3>
                <p className="hw-area-desc">{area.desc}</p>
                <ul className="checks">
                  {area.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
            <article className="card hw-area hw-area--cta" data-rv="" style={stagger(2)}>
              <h3 className="h3">{p.ctaTitle}</h3>
              <p className="hw-area-desc">{p.ctaText}</p>
              <Link className="tlink" href="/contact">
                {p.ctaBtn}
                <Icon name="arrow" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="process">
        <div className="container">
          <SectionHead split index="02" eyebrow={x.processEyebrow} title={x.processTitle} lead={x.processLead} />
          <div className="steps">
            {x.process.map((step, i) => (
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
