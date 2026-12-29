import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language } from '@/types';
import GooeyNav from '@/components/reactbits/GooeyNav';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

const navItems = [
  { href: '/', labelKey: 'navHome' },
  { href: '/missions', labelKey: 'navMissions' },
  { href: '/passport', labelKey: 'navPassport' },
  { href: '/teams', labelKey: 'navTeams' },
  { href: '/about', labelKey: 'navAbout' },
  { href: '/mentor', labelKey: 'navMentor' }
];

export const Navbar = () => {
  const { language, setLanguage } = useExplorer();
  const navigate = useNavigate();
  const [open, setOpen] = useState<boolean>(false);

  const toggleLang = () => setLanguage(language === 'id' ? 'en' : 'id');

  return (
    <>
      <OfflineBanner />
      <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="flex justify-center px-4 py-3">
          <GooeyNav
            items={navItems.map(item => ({
              label: t(language, item.labelKey),
              href: item.href
            }))}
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
            onChange={(_index, item) => {
              if (item.href && item.href !== '#') {
                navigate(item.href);
              }
            }}
            className="mx-auto max-w-md"
          />
          <div className="hidden md:inline-flex items-center gap-2 px-4">
            <button
              onClick={toggleLang}
              aria-label="Ubah bahasa"
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-medium hover:bg-slate-100 transition-colors shadow-sm flex items-center gap-1"
            >
              <svg
                className="h-4 w-4 text-slate-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 002-2H6a2 2 0 002-2v-6a2 2 0 002-2"
                />
              </svg>
              {language.toUpperCase()}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-3 space-y-2">
            {navItems.map(item => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setOpen(false)}
                className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                {t(language, item.labelKey)}
              </Link>
            ))}
            <button
              onClick={() => {
                toggleLang();
                setOpen(false);
              }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors flex items-center gap-2"
            >
              <span>{language.toUpperCase()}</span>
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
    </>
  );
};

export const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs text-slate-500 text-center">
          Young Explorers Network - Komunitas Pelajar Penjelajah Global. Dibuat untuk kompetisi Web Design and Development Competition, IDN International Festival 2026.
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