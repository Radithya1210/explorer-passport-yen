import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ExplorerProvider } from '@/context/ExplorerContext';
import { HomePage } from '@/pages/HomePage';
import { MissionDetailPage } from '@/pages/MissionDetailPage';
import { PassportPage } from '@/pages/PassportPage';
import { MentorDashboardPage } from '@/pages/MentorDashboardPage';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';

function App() {
  return (
    <ExplorerProvider>
      <BrowserRouter>
        <SmoothScroll>
          <div className="min-h-svh flex flex-col">
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/missions" element={<Navigate to="/#missions" replace />} />
                <Route path="/missions/:id" element={<MissionDetailPage />} />
                <Route path="/passport" element={<PassportPage />} />
                <Route path="/teams" element={<Navigate to="/#teams" replace />} />
                <Route path="/about" element={<Navigate to="/#about" replace />} />
                <Route path="/mentor" element={<MentorDashboardPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
          </div>
        </SmoothScroll>
      </BrowserRouter>
    </ExplorerProvider>
  );
}

const NotFoundPage = () => {
  const { language } = useExplorer();
  const t = (key: 'appNotFoundTitle' | 'appNotFoundDescription' | 'appBackHome' | 'appNotFoundCode') => translations[language][key];

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-amber-400">404 / {t('appNotFoundCode')}</p>
      <h1 className="text-3xl font-bold text-slate-100">{t('appNotFoundTitle')}</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">{t('appNotFoundDescription')}</p>
      <a href="/" className="mt-6 rounded-xl border border-zinc-600 bg-zinc-800 px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:bg-zinc-700">{t('appBackHome')}</a>
    </div>
  );
};

export default App;
