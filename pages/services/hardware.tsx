import Link from 'next/link';
import { Icon, type IconName } from '@/components/Icons';
import { SectionHead, stagger } from '@/components/ui';
import { PageHero, ServiceFrame, useFlightStrip } from '@/components/page';
import { HardwareVisual } from '@/components/mocks/ServiceVisuals';
import { useLanguage } from '@/lib/LanguageContext';

const SCOPE_ICONS: IconName[] = ['box', 'cloud', 'flow', 'cpu', 'shield'];

export default function HardwarePage() {
  const { t } = useLanguage();
  const p = t.hardwarePage;
  const x = t.hardwareX;
  const label = t.megaServices.lines[3].label;
  const strip = useFlightStrip('/services/hardware');

  return (
    <ServiceFrame
      current="hardware"
      seo={{ title: p.headTitle, description: t.meta.hardware }}
      cta={{ title: p.ctaTitle, text: p.ctaText, btn: p.ctaBtn }}
    >
      <PageHero
        crumbs={[{ label: t.ui.services, href: '/services' }, { label }]}
        chips={
          <>
            <span className="chip chip--accent">{label}</span>
            <span className="chip">{p.soonLabel}</span>
          </>
        }
        title={x.heroTitle}
        lead={p.heroLead}
        strip={strip}
        actions={
          <>
            <Link className="btn btn-primary btn-lg" href="/contact">
              {p.heroCta}
              <Icon name="arrow" className="arr" />
            </Link>
            <Link className="btn btn-ghost btn-lg" href="/services">
              {p.heroSecondary}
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
          <SectionHead split index="01" eyebrow={x.scopeEyebrow} title={p.scopeTitle} lead={p.soonText}>
            <Link className="tlink" href="/contact">
              {p.ctaBtn}
              <Icon name="arrow" />
            </Link>
          </SectionHead>
          <ul className="scope">
            {p.scope.map((item, i) => (
              <li className="card scope-item" key={item} data-rv="" style={stagger(i)}>
                <span className="scope-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="icon-tile">
                  <Icon name={SCOPE_ICONS[i % SCOPE_ICONS.length]} />
                </span>
                <span className="scope-name">{item}</span>
              </li>
            ))}
            <li className="card scope-item scope-item--soon" data-rv="" style={stagger(p.scope.length)}>
              <span className="chip chip--accent">{p.soonLabel}</span>
              <span className="scope-name">{p.soonTitle}</span>
            </li>
          </ul>
        </div>
      </section>
    </ServiceFrame>
  );
}
