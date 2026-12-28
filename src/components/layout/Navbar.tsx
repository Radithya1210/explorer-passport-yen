import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language } from '@/types';
import { Menu, X, Globe, ArrowUpRight } from 'lucide-react';

const t = (language: Language, key: string) =>
  translations[language][key as keyof (typeof translations)['id']];

const NAV_LINKS = [
  { href: '/', labelKey: 'navHome' },
  { href: '/missions', labelKey: 'navMissions' },
  { href: '/passport', labelKey: 'navPassport' },
  { href: '/teams', labelKey: 'navTeams' },
  { href: '/about', labelKey: 'navAbout' },
  { href: '/mentor', labelKey: 'navMentor' },
];

export const Navbar = () => {
  const { language, setLanguage } = useExplorer();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (href: string) =>
    location.pathname === href ||
    (href === '/missions' && location.pathname.startsWith('/missions/'));

  const goTo = (href: string) => {
    navigate(href);
    setIsMenuOpen(false);
  };

  const toggleLanguage = () => setLanguage(language === 'id' ? 'en' : 'id');

  return (
    <header className="yen-header">
      <nav className="yen-navbar" aria-label="Navigasi utama">
        <button className="yen-brand" onClick={() => goTo('/')} aria-label="YEN Beranda">
          <span className="yen-brand-mark">Y</span>
          <span className="yen-brand-copy">
            <strong>YEN</strong>
            <small>Explorer Passport</small>
          </span>
        </button>

        <div className="yen-nav-links">
          {NAV_LINKS.map(({ href, labelKey }) => (
            <button
              key={href}
              onClick={() => goTo(href)}
              aria-current={isActive(href) ? 'page' : undefined}
              className={`yen-nav-link${isActive(href) ? ' is-active' : ''}`}
            >
              {t(language, labelKey)}
            </button>
          ))}
          <button className="yen-language" onClick={toggleLanguage} aria-label={t(language, 'langToggle')}>
            <Globe size={15} />
            {language.toUpperCase()}
          </button>
        </div>

        <div className="yen-mobile-actions">
          <button className="yen-language" onClick={toggleLanguage} aria-label={t(language, 'langToggle')}>
            <Globe size={15} /> {language.toUpperCase()}
          </button>
          <button
            className="yen-menu-toggle"
            onClick={() => setIsMenuOpen((value) => !value)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="yen-mobile-menu">
          {NAV_LINKS.map(({ href, labelKey }) => (
            <button key={href} onClick={() => goTo(href)} className={isActive(href) ? 'is-active' : ''}>
              {t(language, labelKey)} <ArrowUpRight size={15} />
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export const OfflineBanner = () => {
  const { isOnline } = useExplorer();
  if (isOnline) return null;
  return (
    <div className="yen-offline-banner" role="status">
      Kamu sedang offline. Perubahan akan tersimpan di perangkat ini.
    </div>
  );
};

export const Footer = () => (
  <div className="yen-footer">
    <span>© {new Date().getFullYear()} Young Explorers Network</span>
    <span>Explore · Learn · Contribute</span>
  </div>
);
