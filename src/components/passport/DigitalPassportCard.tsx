import { Fingerprint } from 'lucide-react';
import { CountUp } from '@/components/reactbits/CountUp';
import ProfileCard from '@/components/reactbits/ProfileCard';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language } from '@/types';

const t = (language: Language, key: string) =>
  translations[language][key as keyof (typeof translations)['id']];

interface PassportProfile {
  name: string;
  school: string;
  cityCountry: string;
  passportNumber: string;
  joinedAt: string;
}

interface PassportFieldProps {
  label: string;
  value: string;
}

const PassportField = ({ label, value }: PassportFieldProps) => (
  <div className="min-w-0 border-b border-zinc-700 pb-2">
    <dt className="text-[9px] font-semibold uppercase tracking-[.16em] text-zinc-400">{label}</dt>
    <dd className="mt-1 break-words text-sm font-semibold text-zinc-100">{value}</dd>
  </div>
);

const createInitialAvatar = (name: string) => {
  const initial = name.trim().charAt(0).toUpperCase().replace(/[^A-Z0-9]/, 'Y') || 'Y';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 425"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#3f3f46"/><stop offset="1" stop-color="#18181b"/></linearGradient><radialGradient id="halo"><stop stop-color="#a1a1aa" stop-opacity=".24"/><stop offset="1" stop-color="#18181b" stop-opacity="0"/></radialGradient></defs><rect width="340" height="425" fill="url(#bg)"/><circle cx="170" cy="185" r="138" fill="url(#halo)"/><circle cx="170" cy="185" r="94" fill="none" stroke="#a1a1aa" stroke-opacity=".22"/><circle cx="170" cy="185" r="78" fill="none" stroke="#a1a1aa" stroke-opacity=".16"/><text x="170" y="215" text-anchor="middle" fill="#e4e4e7" font-family="Arial,sans-serif" font-size="112" font-weight="700">${initial}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const DigitalPassportCard = ({
  profile,
  totalPoints,
  totalStamps,
}: {
  profile: PassportProfile;
  totalPoints: number;
  totalStamps: number;
}) => {
  const { language } = useExplorer();
  const isIndonesian = language === 'id';

  return (
    <section className="mb-8 flex justify-center" aria-label={t(language, 'passportTitle')}>
      <ProfileCard
        layout="passport"
        name={profile.name}
        title={isIndonesian ? 'Paspor Penjelajah YEN' : 'YEN Explorer Passport'}
        avatarUrl={createInitialAvatar(profile.name)}
        showUserInfo={false}
        contactText=""
        holo={0}
        glare={0.5}
        tiltStrength={12}
        parallax={8}
        radius={18}
        enableTilt
        intro
        enableMobileTilt={false}
        theme="dark"
      >
        <div className="relative flex h-full flex-col">
          <header className="mb-5 flex items-center justify-between gap-4 border-b border-zinc-700 pb-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-zinc-400">
                {isIndonesian ? 'Paspor penjelajah' : 'Explorer passport'}
              </p>
              <h2 className="mt-1 text-lg font-bold tracking-tight text-zinc-100">
                {isIndonesian ? 'Data keanggotaan' : 'Membership details'}
              </h2>
            </div>
            <Fingerprint className="h-8 w-8 shrink-0 text-zinc-500" strokeWidth={1.25} aria-hidden="true" />
          </header>

          <dl className="grid gap-4">
            <PassportField label={isIndonesian ? 'Nomor paspor' : 'Passport number'} value={profile.passportNumber} />
            <PassportField label={isIndonesian ? 'Asal sekolah' : 'School'} value={profile.school} />
            <PassportField label={isIndonesian ? 'Kota / negara' : 'City / country'} value={profile.cityCountry} />
            <PassportField
              label={isIndonesian ? 'Bergabung sejak' : 'Member since'}
              value={new Date(profile.joinedAt).toLocaleDateString(isIndonesian ? 'id-ID' : 'en-US', { month: 'short', year: 'numeric' })}
            />
          </dl>

          <div className="mt-auto grid grid-cols-2 gap-3 pt-7">
            <div className="rounded-lg border border-zinc-600 bg-zinc-700/70 p-4">
              <p className="text-[9px] font-semibold uppercase tracking-[.16em] text-zinc-400">{t(language, 'commonPoints')}</p>
              <CountUp end={totalPoints} className="mt-1 block text-2xl font-bold tabular-nums text-zinc-100" />
            </div>
            <div className="rounded-lg border border-zinc-600 bg-zinc-700/70 p-4">
              <p className="text-[9px] font-semibold uppercase tracking-[.16em] text-zinc-400">{t(language, 'commonStamp')}</p>
              <CountUp end={totalStamps} className="mt-1 block text-2xl font-bold tabular-nums text-zinc-100" />
            </div>
          </div>

          <footer className="mt-4 flex items-center justify-between gap-3 border-t border-zinc-700 pt-3 text-[9px] font-semibold uppercase tracking-[.15em] text-zinc-400">
            <span>{isIndonesian ? 'Diterbitkan oleh YEN' : 'Issued by YEN'}</span>
            <span className="inline-flex items-center gap-1.5 text-zinc-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" aria-hidden="true" />
              {isIndonesian ? 'Terverifikasi' : 'Verified'}
            </span>
          </footer>
        </div>
      </ProfileCard>
    </section>
  );
};
