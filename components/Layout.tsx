import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useLanguage } from '@/lib/LanguageContext';
import type { Lang } from '@/lib/i18n';
import { Icon, type IconName } from './Icons';

type LayoutProps = {
  children: ReactNode;
};

type PanelId = 'products' | 'services';

const LANGS: { code: Lang; label: string }[] = [
  { code: 'tr', label: 'TR' },
  { code: 'en', label: 'EN' },
];

export default function Layout({ children }: LayoutProps) {
  const { language, setLanguage, t } = useLanguage();
  const router = useRouter();
  const [panel, setPanel] = useState<PanelId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hdrRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const openPanel = (id: PanelId) => {
    cancelClose();
    setPanel(id);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setPanel(null), 170);
  };
  const closeAll = useCallback(() => {
    cancelClose();
    setPanel(null);
    setMenuOpen(false);
  }, []);

  // Navigation closes everything.
  useEffect(() => {
    closeAll();
  }, [router.asPath, closeAll]);

  // Escape closes panels and the mobile menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeAll]);

  // Header state + the scroll-progress plane (written straight to a CSS variable).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      hdrRef.current?.style.setProperty('--progress', p.toFixed(4));
      setScrolled(window.scrollY > 10);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [router.asPath]);

  // The page behind the mobile menu must not scroll.
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [menuOpen]);

  // Scroll reveal. `data-in` is an attribute (not a class) so React re-renders never strip it.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-rv]:not([data-in])'));
    if (!els.length) return;
    const show = (el: Element) => {
      el.setAttribute('data-in', '');
      // Hand the element back to its own transitions once the entrance has played.
      const order = Number((el as HTMLElement).style.getPropertyValue('--i')) || 0;
      window.setTimeout(() => el.setAttribute('data-done', ''), 1000 + order * 80);
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach(show);
      return;
    }

    let fired = false;
    const io = new IntersectionObserver(
      (entries, obs) => {
        fired = true;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -7% 0px' }
    );
    els.forEach((el) => io.observe(el));

    // Embedded webviews occasionally never deliver observer entries; never leave the page blank.
    const safety = setTimeout(() => {
      if (!fired) els.forEach(show);
    }, 2200);

    return () => {
      io.disconnect();
      clearTimeout(safety);
    };
  }, [language, router.asPath]);

  // Cursor-following glow on cards.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const target = e.target as Element | null;
      const card = target?.closest?.<HTMLElement>('.card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);

  const path = router.pathname;
  const products = t.productsNav.items;
  const lines = t.megaServices.lines;

  const langSwitch = (
    <div className="lang" data-lang={language} role="group" aria-label={t.aria.langSelect}>
      <span className="lang-thumb" aria-hidden />
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          aria-pressed={language === l.code}
          onClick={() => setLanguage(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <a className="skip-link" href="#main">
        {t.ui.skip}
      </a>

      <header
        ref={hdrRef}
        className={`hdr${scrolled ? ' is-scrolled' : ''}${panel || menuOpen ? ' is-open' : ''}`}
      >
        <div className="hdr-progress" aria-hidden>
          <span className="hdr-progress-bar" />
          <svg className="hdr-progress-plane" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 12L3 4l4 8-4 8 19-8z" />
          </svg>
        </div>

        <div className="hdr-inner container-wide">
          <Link href="/" className="hdr-brand" aria-label="AI PORT" onClick={closeAll}>
            <img src="/assets/brand/aiport.webp" alt="AI PORT" width={361} height={132} />
          </Link>

          <nav className="hdr-nav" aria-label={t.ui.menu}>
            <div
              className={`hdr-item${panel === 'products' ? ' is-open' : ''}`}
              onMouseEnter={() => openPanel('products')}
              onMouseLeave={scheduleClose}
              onFocus={() => openPanel('products')}
              onBlur={scheduleClose}
            >
              <Link
                className={`hdr-link${path.startsWith('/products') ? ' is-active' : ''}`}
                href="/#products"
                aria-haspopup="true"
                aria-expanded={panel === 'products'}
                onClick={closeAll}
              >
                {t.nav.products}
                <Icon name="chev" />
              </Link>
              <div className="hdr-panel hdr-panel--products">
                <div className="hdr-panel-box">
                  <div className="pnav">
                    {products.map((p) => (
                      <Link
                        key={p.key}
                        href={p.href}
                        className={`pnav-item pnav-item--${p.key}`}
                        onClick={closeAll}
                      >
                        <span className="pnav-code">{p.code}</span>
                        <img className="pnav-logo" src={p.logo} alt={p.name} />
                        <span className="chip">{p.tag}</span>
                        <span className="pnav-title">{p.title}</span>
                        <span className="pnav-desc">{p.desc}</span>
                      </Link>
                    ))}
                  </div>
                  <div className="hdr-panel-foot">
                    <Link className="hdr-panel-foot-main" href="/#products" onClick={closeAll}>
                      <span className="chip chip--brand">{t.nav.products}</span>
                      <span>{t.productsNav.all}</span>
                    </Link>
                    <Link className="tlink" href="/#products" onClick={closeAll}>
                      {t.ui.allProducts}
                      <Icon name="arrow" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`hdr-item${panel === 'services' ? ' is-open' : ''}`}
              onMouseEnter={() => openPanel('services')}
              onMouseLeave={scheduleClose}
              onFocus={() => openPanel('services')}
              onBlur={scheduleClose}
            >
              <Link
                className={`hdr-link${path.startsWith('/services') ? ' is-active' : ''}`}
                href="/services"
                aria-haspopup="true"
                aria-expanded={panel === 'services'}
                onClick={closeAll}
              >
                {t.nav.services}
                <Icon name="chev" />
              </Link>
              <div className="hdr-panel">
                <div className="hdr-panel-box">
                  <div className="snav">
                    {lines.map((line) => (
                      <div className="snav-col" key={line.key}>
                        <Link href={line.href} className="snav-head" onClick={closeAll}>
                          <span className="icon-tile">
                            <Icon name={line.icon as IconName} />
                          </span>
                          {line.label}
                        </Link>
                        <div className="snav-links">
                          {line.items.map((item) => (
                            <Link key={item.label} href={item.href} onClick={closeAll}>
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="hdr-panel-foot">
                    <Link
                      className="hdr-panel-foot-main"
                      href={t.megaServices.highlightHref}
                      onClick={closeAll}
                    >
                      <span className="chip chip--amber">
                        <span className="dot dot--pulse" />
                        {t.megaServices.highlightLabel}
                      </span>
                      <span>{t.megaServices.highlightTitle}</span>
                    </Link>
                    <Link className="tlink" href={t.megaServices.allHref} onClick={closeAll}>
                      {t.megaServices.allCta}
                      <Icon name="arrow" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link
              className={`hdr-link${path === '/careers' ? ' is-active' : ''}`}
              href="/careers"
            >
              {t.navx.careers}
            </Link>
            <Link
              className={`hdr-link${path === '/contact' ? ' is-active' : ''}`}
              href="/contact"
            >
              {t.nav.contact}
            </Link>
          </nav>

          <div className="hdr-actions">
            {langSwitch}
            <Link className="btn btn-primary btn-sm" href="/contact" onClick={closeAll}>
              {t.navx.cta}
              <Icon name="arrow" className="arr" />
            </Link>
            <button
              type="button"
              className="burger"
              aria-label={t.aria.menuToggle}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => {
                setPanel(null);
                setMenuOpen((v) => !v);
              }}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`mnav${menuOpen ? ' is-open' : ''}`}
        {...(menuOpen ? {} : { inert: '' as unknown as boolean })}
      >
        <div className="mnav-group">
          <p className="mnav-label">{t.nav.products}</p>
          <div className="mnav-links">
            {products.map((p) => (
              <Link key={p.key} href={p.href} onClick={closeAll}>
                {p.name}
                <small>{p.tag}</small>
              </Link>
            ))}
          </div>
        </div>
        <div className="mnav-group">
          <p className="mnav-label">{t.nav.services}</p>
          <div className="mnav-links">
            {lines.map((line) => (
              <Link key={line.key} href={line.href} onClick={closeAll}>
                {line.label}
                <Icon name="arrow" />
              </Link>
            ))}
          </div>
        </div>
        <div className="mnav-group">
          <p className="mnav-label">{t.navx.company}</p>
          <div className="mnav-links">
            <Link href="/careers" onClick={closeAll}>
              {t.navx.careers}
              <Icon name="arrow" />
            </Link>
            <Link href="/contact" onClick={closeAll}>
              {t.nav.contact}
              <Icon name="arrow" />
            </Link>
          </div>
        </div>
        <div className="mnav-foot">
          {langSwitch}
          <Link className="btn btn-primary btn-lg btn-block" href="/contact" onClick={closeAll}>
            {t.navx.cta}
            <Icon name="arrow" className="arr" />
          </Link>
        </div>
      </div>

      <main id="main">{children}</main>

      <footer className="ftr">
        <div className="container-wide">
          <div className="ftr-top">
            <div className="ftr-brand">
              <Link href="/" aria-label="AI PORT">
                <img src="/assets/brand/aiport.webp" alt="AI PORT" width={361} height={132} />
              </Link>
              <p className="ftr-tagline">{t.footer.tagline}</p>
              <a className="ftr-mail" href="mailto:info@aiport.tr">
                info@aiport.tr
                <Icon name="arrowUp" />
              </a>
              <div className="ftr-social" aria-label={t.footer.socialLabel}>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Icon name="linkedin" />
                </a>
                <a href="mailto:info@aiport.tr" aria-label="E-mail">
                  <Icon name="mail" />
                </a>
              </div>
            </div>

            <nav className="ftr-cols" aria-label="Footer">
              <div className="ftr-col">
                <h4>{t.footer.colProducts}</h4>
                {products.map((p) => (
                  <Link key={p.key} href={p.href}>
                    {p.name}
                  </Link>
                ))}
              </div>
              <div className="ftr-col">
                <h4>{t.footer.colServices}</h4>
                {lines.map((line) => (
                  <Link key={line.key} href={line.href}>
                    {line.label}
                  </Link>
                ))}
                <Link href="/services">{t.megaServices.allCta}</Link>
              </div>
              <div className="ftr-col">
                <h4>{t.footer.colCompany}</h4>
                <Link href="/#why">{t.navx.why}</Link>
                <Link href="/careers">{t.navx.careers}</Link>
                <Link href="/contact">{t.nav.contact}</Link>
                <a href="#">{t.footer.privacy}</a>
              </div>
              <div className="ftr-col">
                <h4>{t.footer.locationsTitle}</h4>
                <p>{t.footer.locationName}</p>
                <a href="mailto:info@aiport.tr">info@aiport.tr</a>
              </div>
            </nav>
          </div>

          <div className="ftr-word" aria-hidden>
            AI PORT
          </div>
        </div>

        <div className="ftr-bottom-wrap">
          <div className="container-wide ftr-bottom">
            <span>{t.footer.rights}</span>
            <a className="ftr-top-link" href="#main">
              {t.ui.backToTop}
              <Icon name="top" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
