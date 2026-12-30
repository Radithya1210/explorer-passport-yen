import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language, Team } from '@/types';
import { User, Building, Globe, Compass, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CardSurface } from '@/components/reactbits/CardSurface';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

interface ProfileSetupModalProps {
  teams: Team[];
  open: boolean;
  onClose: () => void;
  initialTeamId?: string;
}

export const ProfileSetupModal = ({ teams, open, onClose, initialTeamId }: ProfileSetupModalProps) => {
  const { language, setupProfile } = useExplorer();
  const [previewPassportNumber] = useState(() => Math.floor(1000 + Math.random() * 9000));
  const [form, setForm] = useState<{
    name: string;
    school: string;
    cityCountry: string;
    teamId: string;
  }>({ name: '', school: '', cityCountry: '', teamId: teams[0]?.id ?? '' });

  useEffect(() => {
    if (open && initialTeamId) setForm((current) => ({ ...current, teamId: initialTeamId }));
  }, [open, initialTeamId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setupProfile({ ...form, teamId: form.teamId });
    onClose();
  };

  return (
    createPortal(<AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="relative mx-4 max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto overscroll-contain rounded-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-setup-title"
          >
            <CardSurface className="p-0" variant="gray">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-zinc-900 px-4 py-3 sm:px-6 sm:py-4">
              <h2 id="profile-setup-title" className="text-lg font-bold text-slate-900">{t(language, 'onboardTitle')}</h2>
              <button
                onClick={onClose}
                aria-label={t(language, 'onboardClose')}
                className="rounded p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4 p-4 sm:space-y-5 sm:p-6">
              <p className="text-sm text-slate-500">{t(language, 'onboardSubtitle')}</p>

              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <User className="w-4 h-4" /> {t(language, 'onboardName')}
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={t(language, 'onboardNamePlaceholder')}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Building className="w-4 h-4" /> {t(language, 'onboardSchool')}
                </label>
                <input
                  required
                  value={form.school}
                  onChange={(e) => setForm({ ...form, school: e.target.value })}
                  placeholder={t(language, 'onboardSchoolPlaceholder')}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Globe className="w-4 h-4" /> {t(language, 'onboardCity')}
                </label>
                <input
                  required
                  value={form.cityCountry}
                  onChange={(e) => setForm({ ...form, cityCountry: e.target.value })}
                  placeholder={t(language, 'onboardCityPlaceholder')}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Compass className="w-4 h-4" /> {t(language, 'onboardTeam')}
                </label>
                <select
                  value={form.teamId}
                  onChange={(e) => setForm({ ...form, teamId: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                >
                  {teams.map((team) => (
                    <option key={team.id} value={team.id}>
                      {team.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <label className="text-sm font-medium text-slate-700 block mb-2">
                  {t(language, 'onboardPassportNumber')}
                </label>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 font-mono text-sm">
                  <span className="text-slate-400">YEN-2026-</span>
                  <span id="preview-passport" className="font-bold text-slate-800">
                  {previewPassportNumber}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {t(language, 'onboardPassportAuto')}
                </p>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-700 transition-colors shadow-lg hover:shadow-amber-500/30"
              >
                {t(language, 'onboardBtn')} <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            </CardSurface>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>, document.body)
  );
};

