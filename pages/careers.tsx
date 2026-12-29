import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import { Icon, type IconName } from '@/components/Icons';
import { CareerForm } from '@/components/SiteForms';
import { Crumbs } from '@/components/page';
import { Rich, Runway, nb, stagger } from '@/components/ui';
import { useLanguage } from '@/lib/LanguageContext';

const AREA_ICONS: IconName[] = ['target', 'code', 'handshake'];

export default function CareersPage() {
  const { t } = useLanguage();
  const c = t.careersPage;
  const x = t.careersX;

  return (
    <>
      <Seo title={c.headTitle} description={t.meta.careers} />

      <Layout>
        <section className="phero fpage tone-violet">
          <div className="container-wide">
            <div className="fpage-grid">
              <div className="phero-copy fpage-copy">
                <Crumbs items={[{ label: t.navx.careers }]} />
                <h1 className="h1">
                  <Rich text={x.title} />
                </h1>
                <p className="lead">{nb(c.lead)}</p>

                <div className="fpage-block">
                  <h2 className="fpage-k">{x.areasTitle}</h2>
                  <ul className="areas">
                    {x.areas.map((area, i) => (
                      <li key={area.title} style={stagger(i)}>
                        <span className="icon-tile">
                          <Icon name={AREA_ICONS[i % AREA_ICONS.length]} />
                        </span>
                        <div>
                          <b>{area.title}</b>
                          <p>{area.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="card card-pad fpage-card">
                <h2 className="h3">{x.formTitle}</h2>
                <CareerForm
                  labels={{
                    name: c.name,
                    email: c.email,
                    phone: c.phone,
                    company: '',
                    subject: c.role,
                    message: c.note,
                    role: c.role,
                    note: c.note,
                    cv: c.cv,
                    cvHint: c.cvHint,
                    submit: c.submit,
                    sending: c.sending,
                    success: c.success,
                    error: c.error,
                  }}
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
