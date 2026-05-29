import { useState, useRef, useEffect } from 'react';
import { useTheme, allThemes, ThemeId } from '../context/ThemeContext';
import { useLanguage, allLanguages, LangId } from '../context/LanguageContext';

interface Props {
  variant?: 'light' | 'dark'; // light = for light backgrounds, dark = for dark card backgrounds
}

export default function ThemeLangToggle({ variant = 'light' }: Props) {
  const { theme, setTheme } = useTheme();
  const { lang, t, setLang } = useLanguage();

  const [showTheme, setShowTheme] = useState(false);
  const [showLang, setShowLang] = useState(false);
  const themeRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        setShowTheme(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setShowLang(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const btnBase =
    variant === 'dark'
      ? 'flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all'
      : 'flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-medium transition-all';

  const dropdownBase =
    'absolute right-0 top-full mt-2 z-50 rounded-2xl shadow-2xl border overflow-hidden min-w-[160px] animate-fade-in';

  const dropdownLight = `${dropdownBase} bg-white border-gray-100`;

  const currentLang = allLanguages.find((l) => l.id === lang);

  return (
    <div className="flex items-center gap-2">
      {/* Theme Switcher */}
      <div className="relative" ref={themeRef}>
        <button
          onClick={() => { setShowTheme(!showTheme); setShowLang(false); }}
          className={btnBase}
          title={t.themes}
        >
          <span className="text-base">{theme.emoji}</span>
          <span className="hidden sm:inline text-xs">{t.themes}</span>
          <svg className="w-3.5 h-3.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showTheme && (
          <div className={variant === 'dark' ? `${dropdownBase} bg-gray-800 border-gray-700` : dropdownLight}>
            <div className={`px-3 py-2 border-b text-xs font-bold uppercase tracking-wider ${variant === 'dark' ? 'border-gray-700 text-gray-400' : 'border-gray-100 text-gray-400'}`}>
              {t.themes}
            </div>
            {allThemes.map((th) => (
              <button
                key={th.id}
                onClick={() => { setTheme(th.id as ThemeId); setShowTheme(false); }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all ${
                  theme.id === th.id
                    ? variant === 'dark'
                      ? 'bg-blue-600/30 text-blue-300 font-semibold'
                      : 'bg-blue-50 text-blue-700 font-semibold'
                    : variant === 'dark'
                    ? 'text-gray-300 hover:bg-gray-700'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="text-lg">{th.emoji}</span>
                <span>{th.name}</span>
                {theme.id === th.id && (
                  <svg className="ml-auto w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Language Switcher */}
      <div className="relative" ref={langRef}>
        <button
          onClick={() => { setShowLang(!showLang); setShowTheme(false); }}
          className={btnBase}
          title={t.language}
        >
          <span className="text-base">{currentLang?.flag}</span>
          <span className="hidden sm:inline text-xs">{currentLang?.native}</span>
          <svg className="w-3.5 h-3.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showLang && (
          <div className={variant === 'dark' ? `${dropdownBase} bg-gray-800 border-gray-700` : dropdownLight}>
            <div className={`px-3 py-2 border-b text-xs font-bold uppercase tracking-wider ${variant === 'dark' ? 'border-gray-700 text-gray-400' : 'border-gray-100 text-gray-400'}`}>
              {t.language}
            </div>
            {allLanguages.map((l) => (
              <button
                key={l.id}
                onClick={() => { setLang(l.id as LangId); setShowLang(false); }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all ${
                  lang === l.id
                    ? variant === 'dark'
                      ? 'bg-blue-600/30 text-blue-300 font-semibold'
                      : 'bg-blue-50 text-blue-700 font-semibold'
                    : variant === 'dark'
                    ? 'text-gray-300 hover:bg-gray-700'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="text-lg">{l.flag}</span>
                <div className="text-left">
                  <div>{l.native}</div>
                  <div className={`text-[10px] ${variant === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{l.name}</div>
                </div>
                {lang === l.id && (
                  <svg className="ml-auto w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
