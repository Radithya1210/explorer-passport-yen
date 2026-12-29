import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { scroller } from 'react-scroll';
import { Menu, X } from 'lucide-react';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language } from '@/types';
import GooeyNav from '@/components/reactbits/GooeyNav';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

const navItems = [
  { href: '#home', labelKey: 'navHome' },
  { href: '#missions', labelKey: 'navMissions' },
  { href: '/passport', labelKey: 'navPassport' },
  { href: '#teams', labelKey: 'navTeams' },
  { href: '#about', labelKey: 'navAbout' },
  { href: '/mentor', labelKey: 'navMentor' }
];

const getActiveIndex = (pathname: string, hash: string) => {
  if (pathname === '/') {
    const index = navItems.findIndex(item => item.href === (hash || '#home'));
    return index < 0 ? 0 : index;
  }
  return Math.max(0, navItems.findIndex(item => item.href === pathname));
};

export const Navbar = () => {
  const { language, setLanguage } = useExplorer();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const activeIndex = getActiveIndex(location.pathname, location.hash);
  const visit = (href: string) => navigate(href.startsWith('#') ? { pathname: '/', hash: href } : href);
  const toggleLanguage = () => setLanguage(language === 'id' ? 'en' : 'id');

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) return;
    const target = location.hash.slice(1);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frame = window.requestAnimationFrame(() => {
      scroller.scrollTo(target, {
        duration: prefersReducedMotion ? 0 : 750,
        delay: 0,
        smooth: prefersReducedMotion ? false : 'easeInOutQuart',
        offset: -96
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return (
    <>
      <header className="yen-header">
        <nav className="yen-navbar" aria-label={language === 'id' ? 'Navigasi utama' : 'Main navigation'}>
          <GooeyNav
            items={navItems.map(item => ({ label: t(language, item.labelKey), href: item.href }))}
            activeIndex={activeIndex}
            theme="dark"
            size="md"
            frame={false}
            particleCount={15}
            spread={56}
            animationTime={600}
            timeVariance={300}
            gooeyness={0.5}
            wobble={0.5}
            hoverEffect
            onChange={(_index, item) => item.href && visit(item.href)}
            className="yen-gooey-nav"
          />

          <div className="yen-navbar-actions">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={language === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia'}
              className="yen-language"
            >
              <span aria-hidden="true">文</span>
              {language.toUpperCase()}
            </button>
            <button
              type="button"
              className="yen-menu-toggle"
              onClick={() => setMenuOpen(value => !value)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>

        <button
          type="button"
          className={`yen-menu-backdrop${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen(false)}
          aria-label="Tutup menu navigasi"
          tabIndex={menuOpen ? 0 : -1}
        />
        <nav
          id="yen-mobile-navigation"
          className={`yen-mobile-menu${menuOpen ? ' is-open' : ''}`}
          aria-label={language === 'id' ? 'Navigasi seluler' : 'Mobile navigation'}
          aria-hidden={!menuOpen}
        >
          <div className="yen-mobile-menu-heading">
            <span>{language === 'id' ? 'Navigasi' : 'Navigation'}</span>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Tutup menu">
              <X size={18} />
            </button>
          </div>
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              to={item.href.startsWith('#') ? `/${item.href}` : item.href}
              onClick={event => {
                event.preventDefault();
                visit(item.href);
                setMenuOpen(false);
              }}
              aria-current={index === activeIndex ? 'page' : undefined}
              tabIndex={menuOpen ? 0 : -1}
              className={index === activeIndex ? 'is-active' : ''}
            >
              {t(language, item.labelKey)}
            </Link>
          ))}
        </nav>
      </header>
    </>
  );
};

export const Footer = () => (
  <footer className="border-t border-slate-200 bg-slate-50 py-8 px-4">
    <div className="max-w-5xl mx-auto">
      <p className="text-xs text-slate-500 text-center">
        Young Explorers Network - Komunitas Pelajar Penjelajah Global. Dibuat untuk kompetisi Web Design and Development Competition, IDN International Festival 2026.
      </p>
    </div>
  </footer>
);

export const OfflineBanner = () => {
  const { language, isOnline } = useExplorer();
  if (isOnline) return null;
  return <div className="yen-offline-banner">{t(language, 'commonOffline')}</div>;
};
