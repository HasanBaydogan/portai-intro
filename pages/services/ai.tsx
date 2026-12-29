import Link from 'next/link';
import { Icon, type IconName } from '@/components/Icons';
import { Faq, Rich, SectionHead, stagger } from '@/components/ui';
import { PageHero, ServiceFrame, useFlightStrip } from '@/components/page';
import { AgentMock } from '@/components/mocks/ServiceVisuals';
import { useLanguage } from '@/lib/LanguageContext';
import { trimArrow } from '@/lib/text';

const CAP_ICONS: IconName[] = ['target', 'rocket', 'layers', 'code', 'agent', 'flow'];

export default function AiServicesPage() {
  const { t } = useLanguage();
  const p = t.aiServicesPage;
  const x = t.aiX;
  const strip = useFlightStrip('/services/ai');
  const caps = t.megaServices.lines.find((l) => l.key === 'ai')?.items ?? [];

  return (
    <ServiceFrame
      current="ai"
      seo={{ title: p.headTitle, description: t.meta.ai }}
      cta={{ title: p.ctaTitle, text: p.ctaText, btn: p.ctaBtn }}
    >
      <PageHero
        crumbs={[{ label: t.ui.services, href: '/services' }, { label: t.nav.aiServices }]}
        chips={<span className="chip chip--accent">{t.nav.aiServices}</span>}
        title={x.heroTitle}
        lead={p.heroLead}
        strip={strip}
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
        visual={<AgentMock />}
      />

      <section className="section" id="paths">
        <div className="container">
          <SectionHead split index="01" eyebrow={x.pathsEyebrow} title={p.pathsTitle} lead={p.pathsLead} />

          <div className="paths">
            {p.paths.map((path, i) => (
              <article className="card path" key={path.stage} data-rv="" style={stagger(i)}>
                <header className="path-head">
                  <span className="path-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="path-stage">{path.stage}</span>
                </header>
                <h3 className="h3">{path.title}</h3>
                <p className="path-desc">{path.desc}</p>
                <ul className="path-meta">
                  {path.meta.split(' | ').map((m) => (
                    <li key={m}>
                      <Icon name="clock" />
                      {m}
                    </li>
                  ))}
                </ul>
                <p className="path-gets">{path.getsTitle}</p>
                <ul className="checks">
                  {path.gets.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
                <Link className="tlink" href="/contact">
                  {trimArrow(path.cta)}
                  <Icon name="arrow" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="capabilities">
        <div className="container">
          <SectionHead center index="02" eyebrow={x.capsEyebrow} title={x.capsTitle} />
          <ul className="caps">
            {caps.map((c, i) => (
              <li className="card cap" key={c.label} data-rv="" style={stagger(i)}>
                <span className="icon-tile">
                  <Icon name={CAP_ICONS[i % CAP_ICONS.length]} />
                </span>
                <span>{c.label}</span>
              </li>
            ))}
          </ul>

          <Link className="card card--lift xlink tone-green" href="/services/e-commerce/ai-content" data-rv="">
            <span className="icon-tile">
              <Icon name="image" />
            </span>
            <span className="xlink-copy">
              <b>{p.ecomTitle}</b>
              <span>{p.ecomText}</span>
            </span>
            <span className="tlink">
              {p.ecomCta}
              <Icon name="arrow" />
            </span>
          </Link>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container faq-grid">
          <div className="faq-side" data-rv="">
            <p className="eyebrow">
              <span className="idx">03</span>
              {x.faqEyebrow}
            </p>
            <h2 className="h2">
              <Rich text={p.faqTitle} />
            </h2>
          </div>
          <Faq items={p.faqs} />
        </div>
      </section>
    </ServiceFrame>
  );
}
