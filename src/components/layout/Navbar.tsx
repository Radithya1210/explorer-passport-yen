import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language } from '@/types';
import { Menu, X, Globe } from 'lucide-react';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

export const Navbar = () => {
  const { language, setLanguage } = useExplorer();
  const navigate = useNavigate();
  const [open, setOpen] = useState<boolean>(false);

  const toggleLang = () => setLanguage(language === 'id' ? 'en' : 'id');

  const links = [
    { href: '/', labelKey: 'navHome' },
    { href: '/missions', labelKey: 'navMissions' },
    { href: '/passport', labelKey: 'navPassport' },
    { href: '/teams', labelKey: 'navTeams' },
    { href: '/about', labelKey: 'navAbout' },
    { href: '/mentor', labelKey: 'navMentor' },
  ];

  const isActive = (href: string) => window.location.pathname === href;

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-3">
        <button
          onClick={() => navigate('/')}
          aria-label="Beranda"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <span className="font-bold tracking-tight text-slate-900">YEN</span>
          <span className="hidden sm:inline text-xs font-semibold text-slate-500 tracking-wider uppercase">
            Explorer Passport
          </span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => navigate(link.href)}
              aria-label={t(language, link.labelKey)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {t(language, link.labelKey)}
            </button>
          ))}
          <button
            onClick={toggleLang}
            aria-label={t(language, 'langToggle')}
            className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span className="font-semibold">{language.toUpperCase()}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setOpen(!open)}
            aria-label="Buka menu"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 transition-colors"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-3 space-y-2">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => {
                  navigate(link.href);
                  setOpen(false);
                }}
                aria-label={t(language, link.labelKey)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {t(language, link.labelKey)}
              </button>
            ))}
            <button
              onClick={toggleLang}
              aria-label={t(language, 'langToggle')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors flex items-center gap-2"
            >
              <Globe className="w-4 h-4" />
              <span>{t(language, 'langToggle')}</span>
            </button>
          </div>
          <div className="px-4 py-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Online</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export const Footer = () => {
  const { language } = useExplorer();
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900">YEN</span>
            <span className="text-xs font-semibold text-slate-500 tracking-wider uppercase">Explorer Passport</span>
          </div>
          <div className="flex gap-4 text-slate-400">
            <a href="mailto:hello@yen.example.id" aria-label="Email" className="hover:text-amber-600 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h16c1.1 0 2 .9 2 2s-1 2-2 2-2-.9-2-2H4c-1.1 0-2-.9-2-2s.9-2 2-2zm0 5c1.1 0 2 .9 2 2s-1 2-2 2-2-.9-2-2 .9-2 2-2zm0 6c1.1 0 2 .9 2 2s-1 2-2 2-2-.9-2-2 .9-2 2-2z" />
              </svg>
            </a>
          </div>
        </div>
        <p className="text-xs text-slate-500 text-center">
          Young Explorers Network — Komunitas Pelajar Penjelajah Global. Dibuat untuk kompetisi Web Design and
          Development Competition, IDN International Festival 2026.
        </p>
      </div>
    </footer>
  );
};

export const OfflineBanner = () => {
  const { language, isOnline } = useExplorer();
  if (isOnline) return null;
  const t = (key: string) => translations[language][key as keyof (typeof translations)['id']];
  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 py-2 bg-amber-600 text-white text-xs font-medium text-center shadow-sm">
      {t('commonOffline')}
    </div>
  );
};
