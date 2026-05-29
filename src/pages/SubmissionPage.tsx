import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { Category, Priority } from '../types';
import { saveReport } from '../store';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import ThemeLangToggle from '../components/ThemeLangToggle';

const categories: Category[] = ['Medical', 'Lab Issue', 'Harassment', 'Infrastructure', 'Security'];

const categoryIcons: Record<Category, string> = {
  Medical: '🏥',
  'Lab Issue': '🔬',
  Harassment: '🛡️',
  Infrastructure: '🏗️',
  Security: '🔒',
};

export default function SubmissionPage() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();

  const [category, setCategory] = useState<Category | ''>('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [shake, setShake] = useState(false);

  const isDark = theme.id !== 'light';

  useEffect(() => {
    const loc = searchParams.get('location');
    if (loc) setLocation(decodeURIComponent(loc));
  }, [searchParams]);

  useEffect(() => {
    if (anonymous) {
      setPhone('');
      setPhoneError('');
    }
  }, [anonymous]);

  const validatePhone = (value: string) => {
    if (!value) return '';
    const cleaned = value.replace(/\D/g, '');
    const digits = cleaned.startsWith('91') && cleaned.length === 12 ? cleaned.slice(2) : cleaned;
    if (digits.length !== 10) return t.phoneError;
    if (!/^[6-9]/.test(digits)) return t.phoneStartError;
    return '';
  };

  const formatPhone = (raw: string) => {
    const digits = raw.slice(0, 10);
    if (digits.length <= 5) return digits;
    return `${digits.slice(0, 5)} ${digits.slice(5)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(formatPhone(raw));
    setPhoneError('');
  };

  const handlePhoneBlur = () => {
    setPhoneError(validatePhone(phone));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pErr = validatePhone(phone);
    if (pErr) setPhoneError(pErr);
    if (!category || !description.trim() || pErr) {
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }
    const priority: Priority =
      category === 'Medical' || category === 'Security' ? 'High' : 'Normal';
    saveReport({
      id: uuidv4().slice(0, 8).toUpperCase(),
      category,
      location: location.trim() || 'Not specified',
      description: description.trim(),
      priority,
      status: 'Pending',
      timestamp: new Date().toISOString(),
      anonymous,
      phone: anonymous ? undefined : phone.trim() ? `+91 ${phone.trim()}` : undefined,
    });
    setCategory('');
    setLocation('');
    setDescription('');
    setPhone('');
    setPhoneError('');
    setAnonymous(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  // Dynamic text colors based on theme
  const labelClass = `block text-sm font-semibold mb-2 ${theme.textSecondary}`;
  const inputClass = `w-full px-4 py-3 border-2 rounded-xl text-sm outline-none transition-all resize-none ${theme.inputBg} ${theme.inputBorder} ${theme.inputFocus} focus:ring-4 ${theme.inputText} ${theme.inputPlaceholder}`;

  const getCategoryDesc = (cat: Category): string => {
    const map: Record<Category, string> = {
      Medical: t.medicalDesc,
      'Lab Issue': t.labIssueDesc,
      Harassment: t.harassmentDesc,
      Infrastructure: t.infrastructureDesc,
      Security: t.securityDesc,
    };
    return map[cat];
  };

  const getCategoryLabel = (cat: Category): string => {
    const map: Record<Category, string> = {
      Medical: t.medical,
      'Lab Issue': t.labIssue,
      Harassment: t.harassment,
      Infrastructure: t.infrastructure,
      Security: t.security,
    };
    return map[cat];
  };

  return (
    <div className={`min-h-screen ${theme.pageBg} transition-all duration-300`}>
      {/* Header */}
      <header className={`${theme.headerBg} border-b ${theme.headerBorder} sticky top-0 z-30 transition-all`}>
        <div className="max-w-3xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/30">
              <span className="text-white text-lg">🚨</span>
            </div>
            <div>
              <h1 className={`text-base font-bold leading-tight ${theme.textPrimary}`}>{t.appName}</h1>
              <p className={`text-xs ${theme.textMuted}`}>{t.appTagline}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeLangToggle variant={isDark ? 'dark' : 'light'} />
            <Link
              to="/admin-login"
              className={`text-sm font-medium px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 ${theme.accentBg} ${theme.accentText} border ${theme.accentBorder}`}
            >
              <span>🛡️</span>
              <span className="hidden sm:inline">{t.adminPanel}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-8">
        {/* Success Banner */}
        {submitted && (
          <div className={`mb-6 rounded-2xl p-4 flex items-start gap-3 animate-fade-in shadow-sm border ${
            isDark ? 'bg-green-900/40 border-green-700' : 'bg-green-50 border-green-200'
          }`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${isDark ? 'bg-green-800' : 'bg-green-100'}`}>
              <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className={`font-semibold ${isDark ? 'text-green-300' : 'text-green-800'}`}>{t.successTitle}</p>
              <p className={`text-sm mt-0.5 ${isDark ? 'text-green-400' : 'text-green-600'}`}>{t.successDesc}</p>
            </div>
          </div>
        )}

        {/* Form Card */}
        <div className={`${theme.cardBg} rounded-2xl shadow-xl border ${theme.cardBorder} overflow-hidden transition-all ${shake ? 'animate-shake' : ''}`}>
          {/* Card Header */}
          <div className={`bg-gradient-to-r ${theme.accentGradient} px-6 py-5`}>
            <h2 className="text-white text-xl font-bold">{t.reportEmergency}</h2>
            <p className="text-white/70 text-sm mt-1">{t.fillForm}</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Category */}
            <div>
              <label className={labelClass}>
                {t.category} <span className="text-red-400">{t.categoryRequired}</span>
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {categories.map((cat) => {
                  const isSelected = category === cat;
                  const isHighPriority = cat === 'Medical' || cat === 'Security';
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all text-left ${
                        isSelected
                          ? isHighPriority
                            ? 'border-red-400 bg-red-500/20 text-red-400 shadow-sm'
                            : `border-blue-400 ${theme.accentBg} ${theme.accentText} shadow-sm`
                          : `border-transparent ${theme.badgeNeutralBg} ${theme.textSecondary} hover:border-gray-400/30`
                      }`}
                    >
                      <span className="text-xl shrink-0">{categoryIcons[cat]}</span>
                      <div>
                        <div>{getCategoryLabel(cat)}</div>
                        <div className={`text-[11px] font-normal mt-0.5 ${isSelected ? 'opacity-70' : theme.textMuted}`}>
                          {getCategoryDesc(cat)}
                        </div>
                      </div>
                      {isSelected && (
                        <span className="ml-auto shrink-0">
                          <svg className={`w-4 h-4 ${isHighPriority ? 'text-red-400' : theme.accentText}`} fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {(category === 'Medical' || category === 'Security') && (
                <div className={`mt-2.5 flex items-center gap-2 rounded-lg px-3 py-2 border ${
                  isDark ? 'bg-red-900/30 border-red-700' : 'bg-red-50 border-red-200'
                }`}>
                  <span className="text-red-400 animate-pulse">⚡</span>
                  <p className={`text-xs font-semibold ${isDark ? 'text-red-300' : 'text-red-600'}`}>{t.highPriorityWarning}</p>
                </div>
              )}
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className={labelClass}>{t.location}</label>
              <div className="relative">
                <span className={`absolute left-3 top-1/2 -translate-y-1/2 text-lg ${theme.textMuted}`}>📍</span>
                <input
                  id="location"
                  type="text"
                  placeholder={t.locationPlaceholder}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={`${inputClass} pl-10`}
                />
              </div>
              {searchParams.get('location') && (
                <p className={`mt-1 text-xs flex items-center gap-1 ${theme.accentText}`}>
                  <span>📌</span> {t.autoFilled}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label htmlFor="desc" className={labelClass}>
                {t.description} <span className="text-red-400">{t.descriptionRequired}</span>
              </label>
              <textarea
                id="desc"
                placeholder={t.descriptionPlaceholder}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className={inputClass}
              />
              <p className={`text-xs mt-1 text-right ${theme.textMuted}`}>{description.length} {t.characters}</p>
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phone" className={labelClass}>
                {t.phoneNumber}
                <span className={`ml-2 text-xs font-normal ${theme.textMuted}`}>({t.phoneOptional})</span>
              </label>
              <div className="relative flex items-stretch">
                <div className={`shrink-0 flex items-center gap-1.5 px-3 border-2 border-r-0 rounded-l-xl transition-all select-none ${
                  anonymous
                    ? `${theme.badgeNeutralBg} border-transparent`
                    : phoneError
                    ? 'border-red-400 bg-red-500/10'
                    : `${theme.inputBg} ${theme.inputBorder}`
                }`}>
                  <span className="text-base leading-none">🇮🇳</span>
                  <span className={`text-sm font-bold tracking-wide ${anonymous ? theme.textMuted : theme.textSecondary}`}>+91</span>
                  <div className={`w-px h-5 ${isDark ? 'bg-gray-600' : 'bg-gray-300'}`} />
                </div>
                <input
                  id="phone"
                  type="tel"
                  inputMode="numeric"
                  placeholder={t.phonePlaceholder}
                  value={phone}
                  onChange={handlePhoneChange}
                  onBlur={handlePhoneBlur}
                  disabled={anonymous}
                  maxLength={11}
                  className={`w-full pl-3 pr-4 py-3 border-2 rounded-r-xl text-sm outline-none transition-all font-medium tracking-wide ${
                    anonymous
                      ? `${theme.badgeNeutralBg} border-transparent ${theme.textMuted} cursor-not-allowed`
                      : phoneError
                      ? 'border-red-400 bg-red-500/10 text-red-400 focus:ring-4 focus:ring-red-500/10'
                      : `${theme.inputBg} ${theme.inputBorder} ${theme.inputFocus} focus:ring-4 ${theme.inputText}`
                  }`}
                />
              </div>
              {!anonymous && !phoneError && (
                <p className={`mt-1 text-[11px] text-right ${theme.textMuted}`}>
                  {phone.replace(/\D/g, '').length}/10 {t.phoneDigits}
                </p>
              )}
              {phoneError && !anonymous && (
                <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1 animate-fade-in">
                  <span>⚠️</span> {phoneError}
                </p>
              )}
              {anonymous && (
                <p className={`mt-1.5 text-xs flex items-center gap-1 ${theme.textMuted}`}>
                  <span>🙈</span> {t.phoneHidden}
                </p>
              )}
            </div>

            {/* Divider */}
            <div className={`border-t ${theme.dividerColor}`} />

            {/* Anonymous Checkbox */}
            <label className="flex items-center gap-3 cursor-pointer group py-1">
              <div className="relative shrink-0">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                  className="sr-only peer"
                />
                <div className={`w-5 h-5 border-2 rounded-md peer-checked:border-blue-500 peer-checked:bg-blue-500 transition-all flex items-center justify-center ${isDark ? 'border-gray-500' : 'border-gray-300'}`}>
                  {anonymous && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>
              <div>
                <span className={`text-sm font-medium flex items-center gap-2 ${theme.textSecondary}`}>
                  {t.anonymous}
                  <span className="text-base">👤</span>
                </span>
                <p className={`text-xs mt-0.5 ${theme.textMuted}`}>{t.anonymousDesc}</p>
              </div>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              className={`w-full bg-gradient-to-r ${theme.accentGradient} text-white font-semibold py-3.5 rounded-xl hover:opacity-90 active:scale-[0.98] transition-all shadow-lg text-sm flex items-center justify-center gap-2`}
            >
              <span>🚨</span>
              <span>{t.submitBtn}</span>
            </button>
          </form>
        </div>

        {/* Emergency Hotlines */}
        <div className="mt-6 space-y-3">
          <div className="flex items-center gap-2">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400/40 to-transparent" />
            <p className="text-xs text-red-400 font-bold uppercase tracking-widest whitespace-nowrap px-2">
              {t.emergencyHotlines}
            </p>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-400/40 to-transparent" />
          </div>
          <p className={`text-center text-xs ${theme.textMuted}`}>{t.tapDesc}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Police — 100 */}
            <a
              href="tel:100"
              aria-label="Call Indian Police emergency number 100"
              role="button"
              className="group relative flex items-center gap-4 bg-gradient-to-br from-red-600 via-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 active:scale-[0.97] text-white rounded-2xl px-5 py-4 shadow-xl shadow-red-500/30 transition-all duration-200 overflow-hidden select-none"
              style={{ textDecoration: 'none' }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />
              <span className="absolute top-3 right-3 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-300 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-400"></span>
              </span>
              <div className="shrink-0 w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center shadow-inner border border-white/20">
                <span className="text-3xl animate-phone-ring">🚔</span>
              </div>
              <div className="flex-1 min-w-0">
                <span className="inline-flex items-center gap-1 bg-white/20 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-300 animate-pulse inline-block"></span>
                  {t.lifeThreaten}
                </span>
                <p className="text-3xl font-black leading-none tracking-tight">100</p>
                <p className="text-xs text-red-100 mt-1 font-semibold tracking-wide">{t.policeEmergency}</p>
              </div>
              <div className="shrink-0 flex flex-col items-center gap-1">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center animate-call-glow border border-white/30">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z"/>
                  </svg>
                </div>
                <span className="text-[9px] font-bold uppercase tracking-wider text-red-200">{t.tapToCall}</span>
              </div>
            </a>

            {/* Ambulance — 108 */}
            <a
              href="tel:108"
              aria-label="Call Indian Ambulance emergency number 108"
              role="button"
              className="group relative flex items-center gap-4 bg-gradient-to-br from-emerald-600 via-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 active:scale-[0.97] text-white rounded-2xl px-5 py-4 shadow-xl shadow-emerald-500/30 transition-all duration-200 overflow-hidden select-none"
              style={{ textDecoration: 'none' }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />
              <span className="absolute top-3 right-3 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-300 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-400"></span>
              </span>
              <div className="shrink-0 w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center shadow-inner border border-white/20">
                <span className="text-3xl animate-phone-ring" style={{ animationDelay: '1.2s' }}>🚑</span>
              </div>
              <div className="flex-1 min-w-0">
                <span className="inline-flex items-center gap-1 bg-white/20 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-300 animate-pulse inline-block"></span>
                  {t.medicalEmergency}
                </span>
                <p className="text-3xl font-black leading-none tracking-tight">108</p>
                <p className="text-xs text-emerald-100 mt-1 font-semibold tracking-wide">{t.ambulanceService}</p>
              </div>
              <div className="shrink-0 flex flex-col items-center gap-1">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center animate-call-glow border border-white/30">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z"/>
                  </svg>
                </div>
                <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-200">{t.tapToCall}</span>
              </div>
            </a>
          </div>

          <div className={`flex items-center justify-center gap-2 py-1`}>
            <svg className={`w-3.5 h-3.5 shrink-0 ${theme.textMuted}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <p className={`text-[11px] font-medium ${theme.textMuted}`}>{t.indiaNumbers}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
