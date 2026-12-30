import { useRef, useState } from 'react';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language } from '@/types';
import { ArrowLeft, ArrowRight, Bell, CheckCircle2, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { CardSurface } from '@/components/reactbits/CardSurface';

const t = (lang: Language, key: string) => translations[lang][key as keyof (typeof translations)['id']];

const flagEmoji: Record<string, string> = {
  JP: '🇯🇵',
  SA: '🇸🇦',
  ID: '🇮🇩',
  GB: '🇬🇧',
  KR: '🇰🇷',
};

export const DailyPhraseWidget = () => {
  const { language, dailyPhrases, togglePhraseLearned, isPhraseLearned } = useExplorer();
  const [index, setIndex] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const phraseCount = dailyPhrases.length;
  const phrase = phraseCount ? dailyPhrases[index % phraseCount] : null;
  const learned = phrase ? isPhraseLearned(phrase.id) : false;

  const move = (step: number) => {
    if (phraseCount) setIndex((current) => (current + step + phraseCount) % phraseCount);
  };

  const speak = () => {
    if (!phrase || !('speechSynthesis' in window)) return;
    const utterance = new SpeechSynthesisUtterance(phrase.phrase);
    utterance.lang = phrase.speechLang;
    window.speechSynthesis.speak(utterance);
  };

  const handleLearned = () => {
    if (phrase) togglePhraseLearned(phrase.id);
  };

  return (
    <CardSurface className="min-w-0 p-4 sm:p-5" minHeight={250}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="flex min-w-0 items-center gap-2 text-xs font-semibold text-slate-900 sm:text-sm">
          <Bell className="h-4 w-4 text-amber-600" />
          <span className="truncate">{t(language, 'homePhraseWidget')}</span>
        </h3>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={t(language, 'dailyPhrasePrevious')}
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40"
            disabled={phraseCount < 2}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={t(language, 'dailyPhraseNext')}
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40"
            disabled={phraseCount < 2}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {phrase ? (
        <motion.div
          key={phrase.id}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.18 }}
          onPointerDown={(event) => {
            pointerStart.current = event.clientX;
          }}
          onPointerUp={(event) => {
            if (pointerStart.current === null) return;
            const distance = event.clientX - pointerStart.current;
            pointerStart.current = null;
            if (Math.abs(distance) > 48) move(distance < 0 ? 1 : -1);
          }}
          onPointerCancel={() => {
            pointerStart.current = null;
          }}
          className="relative flex min-h-28 min-w-0 flex-col items-stretch gap-3 touch-pan-y sm:flex-row sm:items-center sm:justify-between sm:gap-4"
        >
          <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
            <span className="text-lg leading-snug sm:text-xl">{flagEmoji[phrase.flagCode] ?? '🌐'} {phrase.phrase}</span>
            <p className="mt-1 break-words font-mono text-xs text-slate-500">{phrase.phonetic}</p>
            <p className="mt-2 break-words text-sm leading-5 text-slate-600">{phrase.meaning[language]}</p>
            <p className="mt-1 break-words text-[11px] leading-4 italic text-slate-400">{phrase.usageTip[language]}</p>
          </div>
          <div className="flex w-full shrink-0 items-center justify-end gap-2 sm:ml-2 sm:w-auto sm:flex-col sm:items-end sm:gap-2 lg:flex-row lg:items-center">
            <button
              type="button"
              onClick={speak}
              aria-label={t(language, 'phrasePronounce')}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-600 bg-zinc-800 px-3 py-2 text-sm font-medium text-amber-500 transition-colors hover:bg-zinc-700"
            >
              <Volume2 className="h-4 w-4" />
              <span className="hidden sm:inline">{t(language, 'phrasePronounce')}</span>
            </button>
            <button
              type="button"
              onClick={handleLearned}
              aria-label={t(language, learned ? 'phraseMarkUnlearned' : 'phraseMarkLearned')}
              className={`min-h-10 min-w-0 flex-1 rounded-lg border border-zinc-600 px-3 py-2 text-xs font-medium leading-snug transition-colors sm:flex-none sm:text-sm ${
                learned
                  ? '!bg-zinc-700 !text-zinc-100 hover:!bg-zinc-600'
                  : '!bg-zinc-800 !text-zinc-200 hover:!bg-zinc-700'
              }`}
            >
              {learned ? (
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> {t(language, 'commonStamp')}
                </span>
              ) : t(language, 'phraseLearned')}
            </button>
          </div>
        </motion.div>
      ) : (
        <p className="flex min-h-28 items-center justify-center text-sm text-slate-500">
          {t(language, 'dailyPhraseNone')}
        </p>
      )}

      {phraseCount > 1 && (
        <div className="mt-3 flex justify-center gap-1" aria-label={t(language, 'dailyPhraseChoose')}>
          {dailyPhrases.map((item, phraseIndex) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(phraseIndex)}
              aria-label={`${t(language, 'homePhraseWidget')} ${phraseIndex + 1}`}
              aria-current={phraseIndex === index % phraseCount ? 'true' : undefined}
              className={`h-2 w-2 rounded-full transition-colors ${phraseIndex === index % phraseCount ? 'bg-amber-600' : 'bg-slate-200 hover:bg-slate-300'}`}
            />
          ))}
        </div>
      )}
    </CardSurface>
  );
};
