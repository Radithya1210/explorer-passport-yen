import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ExplorerProvider } from '@/context/ExplorerContext';
import { HomePage } from '@/pages/HomePage';
import { MissionsPage } from '@/pages/MissionsPage';
import { MissionDetailPage } from '@/pages/MissionDetailPage';
import { PassportPage } from '@/pages/PassportPage';
import { TeamsPage } from '@/pages/TeamsPage';
import { AboutPage } from '@/pages/AboutPage';
import { MentorDashboardPage } from '@/pages/MentorDashboardPage';

function App() {
  return (
    <ExplorerProvider>
      <BrowserRouter>
        <div className="min-h-svh flex flex-col">
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/missions" element={<MissionsPage />} />
              <Route path="/missions/:id" element={<MissionDetailPage />} />
              <Route path="/passport" element={<PassportPage />} />
              <Route path="/teams" element={<TeamsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/mentor" element={<MentorDashboardPage />} />
              <Route path="*" element={<div className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-6 text-center"><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-amber-700">404 / Not Found</p><h1 className="text-3xl font-bold text-slate-900">Halaman tidak ditemukan</h1><p className="mt-3 max-w-md text-sm leading-6 text-slate-500">Alamat yang kamu buka tidak tersedia atau sudah dipindahkan.</p><a href="/" className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">Kembali ke beranda</a></div>} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ExplorerProvider>
  );
}

export default App;
