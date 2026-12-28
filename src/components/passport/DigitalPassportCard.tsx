import { CountUp } from '@/components/reactbits/CountUp';
import HoloCard from '@/components/reactbits/HoloCard';
import { translations } from '@/data/translations';
import type { Language } from '@/types';
import { useExplorer } from '@/context/ExplorerContext';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

/** Buat avatar placeholder SVG dari inisial nama (tanpa gambar eksternal) */
const makeAvatar = (name: string): string => {
  const initial = name ? name.charAt(0).toUpperCase() : '?';
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="320" height="452" viewBox="0 0 320 452">
      <rect width="320" height="452" fill="#0F172A" rx="16" />
      <circle cx="160" cy="130" r="52" fill="#1E3A8A" />
      <text x="160" y="140" font-family="JetBrains Mono, monospace" font-size="48" font-weight="bold" fill="#F59E0B" text-anchor="middle">${initial}</text>
      <text x="160" y="300" font-family="JetBrains Mono, monospace" font-size="14" fill="#94A3B8" text-anchor="middle">YEN PASSPORT</text>
      <text x="160" y="322" font-family="JetBrains Mono, monospace" font-size="12" fill="#64748B" text-anchor="middle">YEN-2026-XXXX</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const DigitalPassportCard = ({
  profile,
  totalPoints,
  totalStamps,
}: {
  profile: { name: string; school: string; cityCountry: string; passportNumber: string; joinedAt: string };
  totalPoints: number;
  totalStamps: number;
}) => {
  const { language } = useExplorer();
  const avatar = makeAvatar(profile.name);

  return (
    <section className="mb-8">
      {/* Kartu paspor holografis (React Bits HoloCard) */}
      <HoloCard
        image={avatar}
        alt={`Paspor ${profile.name}`}
        preset="gold"
        intensity={0.9}
        scale={1}
        edgeSparkle={0.8}
        frame={4}
        glare={0.5}
        foilColor="#D97706"
        width={320}
        radius={16}
        tiltMax={14}
        hoverScale={1.04}
        idle
        shadow
        className="mx-auto"
      />

      <div className="mt-6 grid grid-cols-2 gap-6 items-start">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-xl border border-slate-200 bg-slate-100 flex items-center justify-center text-slate-900 font-bold">
              {profile.name.charAt(0)}
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">{profile.name}</div>
              <div className="text-xs text-slate-500 font-mono">{profile.passportNumber}</div>
            </div>
          </div>
          <div className="space-y-1.5 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                🏫
              </span>
              <span>{profile.school}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                📍
              </span>
              <span>{profile.cityCountry}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end justify-between">
          <div className="flex items-baseline gap-1">
            <CountUp end={totalPoints} className="text-2xl font-bold text-slate-900" />
            <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">
              {t(language, 'commonPoints')}
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <CountUp end={totalStamps} className="text-2xl font-bold text-amber-600" />
            <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">
              {t(language, 'commonStamp')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
