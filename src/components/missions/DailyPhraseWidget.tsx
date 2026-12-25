import { useState } from 'react';
import { useExplorer } from '@/context/ExplorerContext';
import { translations } from '@/data/translations';
import type { Language } from '@/types';
import { Bell, CheckCircle2, Volume2, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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
  const [pronounceOpen, setPronounceOpen] = useState(false);

  const phrase = dailyPhrases[index % dailyPhrases.length];
  const learned = isPhraseLearned(phrase.id);

  const next = () => setIndex((i) => (i + 1) % dailyPhrases.length);
  const prev = () => setIndex((i) => (i - 1 + dailyPhrases.length) % dailyPhrases.length);

  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(phrase.phrase);
    utterance.lang = phrase.speechLang;
    window.speechSynthesis.speak(utterance);
  };

  const handleLearned = (e: React.MouseEvent) => {
    e.stopPropagation();
    togglePhraseLearned(phrase.id);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
          <Bell className="w-4 h-4 text-amber-600" />
          {t(language, 'homePhraseWidget')}
        </h3>
        <button
          onClick={() => setPronounceOpen(true)}
          aria-label="Ungkapan lain"
          className="rounded p-1.5 text-slate-400 hover:bg-slate-100 transition-colors"
        >
          <Play className="w-4 h-4" />
        </button>
      </div>

      <motion.div
        key={phrase.id}
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -10 }}
        transition={{ duration: 0.2 }}
        className="relative h-24 flex items-center justify-between overflow-hidden"
      >
        <div className="flex-1 flex flex-col justify-center">
          <span className="text-xl">{flagEmoji[phrase.flagCode] ?? '🌐'} {phrase.phrase}</span>
          <p className="text-xs text-slate-500 mt-1 font-mono">{phrase.phonetic}</p>
          <p className="text-sm text-slate-600 mt-2">{phrase.meaning[language]}</p>
          <p className="text-[11px] text-slate-400 mt-1 italic">{phrase.usageTip[language]}</p>
        </div>
        <div className="flex items-center gap-2 ml-4">
          <button
            onClick={speak}
            aria-label={t(language, 'phrasePronounce')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-amber-600 hover:bg-amber-50 transition-colors"
          >
            <Volume2 className="w-4 h-4" /> {t(language, 'phrasePronounce')}
          </button>
          <button
            onClick={handleLearned}
            aria-label={learned ? 'Tandai belum dipelajari' : 'Tandai sudah dipelajari'}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              learned
                ? 'bg-amber-100 text-amber-700'
                : 'bg-slate-100 text-slate-700 hover:bg-amber-600 hover:text-white'
            }`}
          >
            {learned ? (
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> {t(language, 'commonStamp')}
              </span>
            ) : (
              t(language, 'phraseLearned')
            )}
          </button>
        </div>
      </motion.div>

      <div className="flex justify-center gap-1 mt-3">
        {dailyPhrases.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Phrase ${i + 1}`}
            className={`w-2 h-2 rounded-full transition-colors ${i === index % dailyPhrases.length ? 'bg-amber-600' : 'bg-slate-200 hover:bg-slate-300'}`}
          />
        ))}
      </div>

      <AnimatePresence>
        {pronounceOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setPronounceOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md mx-4 rounded-2xl border border-slate-200 bg-white shadow-2xl p-6"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-2">{t(language, 'phrasePronounce')}</h3>
              <p className="text-xl font-mono text-slate-900 mb-4">{phrase.phrase}</p>
              <p className="text-sm text-slate-500 mb-4">{phrase.targetLanguage}</p>
              <button
                onClick={speak}
                className="px-4 py-2 rounded-lg bg-amber-600 text-white font-medium hover:bg-amber-700 transition-colors w-full"
              >
                <Volume2 className="w-4 h-4 mr-2" /> {t(language, 'phrasePronounce')}
              </button>
              <button
                onClick={() => setPronounceOpen(false)}
                className="mt-3 px-4 py-2 rounded-lg bg-slate-100 text-slate-700 font-medium hover:bg-slate-200 transition-colors w-full"
              >
                Tutup
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
