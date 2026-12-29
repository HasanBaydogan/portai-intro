import Link from 'next/link';
import Layout from '@/components/Layout';
import Seo from '@/components/Seo';
import { Icon } from '@/components/Icons';
import { Rich, Runway, nb } from '@/components/ui';
import { useLanguage } from '@/lib/LanguageContext';

export default function NotFoundPage() {
  const { t } = useLanguage();
  const n = t.notFound;
  const cols = t.home.board.cols;
  const [prefix, digits] = n.code.split(' ');

  return (
    <>
      <Seo title={n.headTitle} description={n.text} noindex />

      <Layout>
        <section className="phero nf">
          <div className="container nf-inner">
            <div className="nf-board" aria-hidden>
              <div className="nf-board-row">
                <span className="nf-k">{n.codeLabel}</span>
                <span className="nf-cells nf-cells--sm">
                  {prefix.split('').map((ch, i) => (
                    <i key={i}>{ch}</i>
                  ))}
                </span>
                <span className="nf-cells">
                  {(digits ?? '404').split('').map((ch, i) => (
                    <i key={i} style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
                      {ch}
                    </i>
                  ))}
                </span>
              </div>
              <div className="nf-board-row">
                <span className="nf-k">{cols.status}</span>
                <span className="nf-status">
                  <i className="dot dot--pulse" />
                  {n.status}
                </span>
              </div>
            </div>

            <h1 className="h1">
              <Rich text={n.title} />
            </h1>
            <p className="lead">{nb(n.text)}</p>
            <div className="btn-row">
              <Link className="btn btn-primary btn-lg" href="/">
                {n.cta}
                <Icon name="arrow" className="arr" />
              </Link>
              <Link className="btn btn-ghost btn-lg" href="/#products">
                {n.alt}
              </Link>
            </div>

            <div className="nf-runway">
              <Runway />
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
}
