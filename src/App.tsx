import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ExplorerProvider } from '@/context/ExplorerContext';
import { Navbar, OfflineBanner } from '@/components/layout/Navbar';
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
          <OfflineBanner />
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/missions" element={<MissionsPage />} />
              <Route path="/missions/:id" element={<MissionDetailPage />} />
              <Route path="/passport" element={<PassportPage />} />
              <Route path="/teams" element={<TeamsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/mentor" element={<MentorDashboardPage />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ExplorerProvider>
  );
}

export default App;
