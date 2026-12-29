import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import { Icon } from '@/components/Icons';
import { ContactForm } from '@/components/SiteForms';
import { Crumbs } from '@/components/page';
import { Rich, Runway, nb, stagger } from '@/components/ui';
import { useLanguage } from '@/lib/LanguageContext';

const MAIL = 'info@aiport.tr';

export default function ContactPage() {
  const { t, language } = useLanguage();
  const x = t.contactX;

  return (
    <>
      <Seo title={t.contactPage.headTitle} description={t.meta.contact} />

      <Layout>
        <section className="phero fpage">
          <div className="container-wide">
            <div className="fpage-grid">
              <div className="phero-copy fpage-copy">
                <Crumbs items={[{ label: t.nav.contact }]} />
                <h1 className="h1">
                  <Rich text={x.title} />
                </h1>
                <p className="lead">{nb(t.contactPage.lead)}</p>

                <div className="fpage-block">
                  <h2 className="fpage-k">{x.stepsTitle}</h2>
                  <ol className="tsteps">
                    {x.steps.map((step, i) => (
                      <li key={step.title} style={stagger(i)}>
                        <span className="tsteps-n">{String(i + 1).padStart(2, '0')}</span>
                        <div>
                          <b>{step.title}</b>
                          <p>{step.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="fpage-info">
                  <a className="fpage-info-item" href={`mailto:${MAIL}`}>
                    <span className="icon-tile">
                      <Icon name="mail" />
                    </span>
                    <span>
                      <small>{x.directTitle}</small>
                      {MAIL}
                    </span>
                  </a>
                  <div className="fpage-info-item">
                    <span className="icon-tile">
                      <Icon name="pin" />
                    </span>
                    <span>
                      <small>{x.locationTitle}</small>
                      {t.footer.locationName}
                    </span>
                  </div>
                </div>
              </div>

              <div className="card card-pad fpage-card">
                <h2 className="h3">{x.formTitle}</h2>
                <ContactForm
                  labels={t.contact}
                  defaultSubject={language === 'tr' ? 'Demo / İletişim' : 'Demo / Contact'}
                />
              </div>
            </div>

            <div className="fpage-runway">
              <Runway />
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
