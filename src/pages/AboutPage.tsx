import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language } from '@/types';
import { Navbar, OfflineBanner } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Dock } from '@/components/reactbits/Dock';
import { BookOpen, Code2, Users, Globe, Award, Layers } from 'lucide-react';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

export const AboutPage = () => {
  const { language } = useExplorer();

  const steps = [
    { num: '1', title: t(language, 'aboutStep1'), desc: 'Dapatkan nomor paspor unik: YEN-2026-XXXX.' },
    { num: '2', title: t(language, 'aboutStep2'), desc: 'Kumpulkan stempel digital dan poin dari setiap misi.' },
    { num: '3', title: t(language, 'aboutStep3'), desc: 'Naikkan tim Anda di papan peringkat lintas sekolah.' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <OfflineBanner />
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">{t(language, 'aboutTitle')}</h1>
          <p className="text-slate-600">{t(language, 'aboutSubtitle')}</p>
          <p className="text-slate-600 mt-4 leading-relaxed max-w-2xl">
            {t(language, 'aboutDesc')}
          </p>
        </div>

        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Layers className="w-5 h-5 text-amber-600" />
          Sinergi Tema
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: Code2,
              color: 'bg-sky-500/10 text-sky-700 border-sky-200',
              title: t(language, 'aboutTech'),
              desc: t(language, 'aboutTechDesc'),
            },
            {
              icon: Globe,
              color: 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
              title: t(language, 'aboutLang'),
              desc: t(language, 'aboutLangDesc'),
            },
            {
              icon: Award,
              color: 'bg-violet-500/10 text-violet-700 border-violet-200',
              title: t(language, 'aboutLead'),
              desc: t(language, 'aboutLeadDesc'),
            },
          ].map((s, i) => (
            <div key={i} className={`rounded-xl border p-6 bg-white ${s.color} shadow-sm`}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 bg-white border border-slate-200">
                <s.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">{s.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-xl font-bold text-slate-900 mb-6">{t(language, 'aboutHowWorks')}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.num} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm font-bold shrink-0">
                {s.num}
              </div>
              <div className="text-sm font-medium text-slate-800">{s.title}</div>
              <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <Dock activePath="/about" />

      <footer className="mt-16 border-t border-slate-200 bg-white">
        <Footer />
      </footer>
    </div>
  );
};
