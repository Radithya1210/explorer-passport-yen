import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { scroller } from 'react-scroll';
import { Menu, X } from 'lucide-react';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language } from '@/types';
import GooeyNav from '@/components/reactbits/GooeyNav';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

const navItems = [
  { href: '/home', labelKey: 'navHome' },
  { href: '/missions', labelKey: 'navMissions' },
  { href: '/passport', labelKey: 'navPassport' },
  { href: '/teams', labelKey: 'navTeams' },
  { href: '/about', labelKey: 'navAbout' },
  { href: '/mentor', labelKey: 'navMentor' }
];

const getActiveIndex = (pathname: string, hash: string) => {
  if (pathname === '/') {
    const index = navItems.findIndex(item => item.href === (hash ? `/${hash.slice(1)}` : '/home'));
    return index < 0 ? 0 : index;
  }
  return Math.max(0, navItems.findIndex(item => item.href === pathname || (pathname.startsWith('/missions/') && item.href === '/missions')));
};

export const Navbar = () => {
  const { language, setLanguage } = useExplorer();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const activeIndex = getActiveIndex(location.pathname, location.hash);
  const visit = (href: string) => navigate(href);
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
    const sectionTargets: Record<string, string> = {
      '/': 'home',
      '/home': 'home',
      '/missions': 'missions',
      '/teams': 'teams',
      '/about': 'about'
    };
    const target = location.pathname === '/' && location.hash
      ? location.hash.slice(1)
      : sectionTargets[location.pathname];
    if (!target) return;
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
    createPortal(<>
      <header className="yen-header">
        <nav className="yen-navbar" aria-label={t(language, 'navMainAria')}>
          <GooeyNav
            items={navItems.map(item => ({ label: t(language, item.labelKey), href: item.href }))}
            activeIndex={activeIndex}
            theme="dark"
            size="sm"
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
              aria-label={t(language, language === 'id' ? 'navSwitchEnglish' : 'navSwitchIndonesian')}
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
              aria-label={t(language, menuOpen ? 'navClose' : 'navOpen')}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>

        <button
          type="button"
          className={`yen-menu-backdrop${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen(false)}
          aria-label={t(language, 'navCloseOverlay')}
          tabIndex={menuOpen ? 0 : -1}
        />
        <nav
          id="yen-mobile-navigation"
          className={`yen-mobile-menu${menuOpen ? ' is-open' : ''}`}
          aria-label={t(language, 'navMobileAria')}
          aria-hidden={!menuOpen}
        >
          <div className="yen-mobile-menu-heading">
            <span>{t(language, 'navHeading')}</span>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label={t(language, 'navClose')}>
              <X size={18} />
            </button>
          </div>
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              to={item.href}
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
    </>, document.body)
  );
};

export const Footer = () => {
  const { language } = useExplorer();
  return (
    <footer className="border-t border-slate-200 bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-center text-xs text-slate-500">{t(language, 'footerText')}</p>
      </div>
    </footer>
  );
};

export const OfflineBanner = () => {
  const { language, isOnline } = useExplorer();
  if (isOnline) return null;
  return <div className="yen-offline-banner">{t(language, 'commonOffline')}</div>;
};
