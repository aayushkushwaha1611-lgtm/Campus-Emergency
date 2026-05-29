import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { setAdminSession, isAdminLoggedIn } from '../store';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import ThemeLangToggle from '../components/ThemeLangToggle';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { t } = useLanguage();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    if (isAdminLoggedIn()) navigate('/admin');
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    if (username.trim() === 'admin' && password === 'campus2024') {
      setAdminSession();
      navigate('/admin');
    } else {
      setLoading(false);
      setError(t.invalidCreds);
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  // Use the theme's gradient for the login background — always dark/vibrant
  const bgGradient =
    theme.id === 'ocean'
      ? 'from-cyan-950 via-teal-900 to-cyan-950'
      : theme.id === 'purple'
      ? 'from-purple-950 via-violet-900 to-purple-950'
      : theme.id === 'dark'
      ? 'from-gray-950 via-gray-900 to-gray-950'
      : 'from-blue-900 via-blue-800 to-indigo-900';

  const blobColor1 =
    theme.id === 'ocean' ? 'bg-cyan-600/20' : theme.id === 'purple' ? 'bg-purple-600/20' : theme.id === 'dark' ? 'bg-blue-800/20' : 'bg-blue-600/20';
  const blobColor2 =
    theme.id === 'ocean' ? 'bg-teal-600/20' : theme.id === 'purple' ? 'bg-violet-600/20' : theme.id === 'dark' ? 'bg-indigo-800/20' : 'bg-indigo-600/20';

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bgGradient} flex items-center justify-center px-4 py-12 relative overflow-hidden transition-all duration-500`}>
      {/* Background blobs */}
      <div className={`absolute top-0 left-0 w-96 h-96 ${blobColor1} rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none`} />
      <div className={`absolute bottom-0 right-0 w-96 h-96 ${blobColor2} rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none`} />
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-white/5 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* Theme/Lang toggle — top right */}
      <div className="absolute top-4 right-4 z-50">
        <ThemeLangToggle variant="dark" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Branding */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl mb-4 shadow-2xl border border-white/20">
            <span className="text-4xl">🛡️</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-1 tracking-tight">{t.adminPortal}</h1>
          <p className="text-white/60 text-sm">{t.campusSystem}</p>
        </div>

        {/* Card */}
        <div className={`bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden ${shake ? 'animate-shake' : ''}`}>
          <div className="px-8 pt-8 pb-6 border-b border-white/10">
            <h2 className="text-xl font-bold text-white">{t.signInTitle}</h2>
            <p className="text-white/60 text-sm mt-1">{t.signInDesc}</p>
          </div>

          <form onSubmit={handleLogin} className="px-8 py-6 space-y-5">
            {error && (
              <div className="bg-red-500/20 border border-red-400/40 rounded-xl px-4 py-3 flex items-center gap-3 animate-fade-in">
                <span className="text-red-300 text-lg shrink-0">⚠️</span>
                <p className="text-red-200 text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Username */}
            <div>
              <label className="block text-sm font-semibold text-white/80 mb-2">{t.username}</label>
              <div className={`relative rounded-xl border-2 transition-all duration-200 ${focusedField === 'username' ? 'border-white/50 bg-white/20' : 'border-white/20 bg-white/10'}`}>
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 text-lg">👤</span>
                <input
                  type="text"
                  placeholder={t.usernamePlaceholder}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onFocus={() => setFocusedField('username')}
                  onBlur={() => setFocusedField(null)}
                  required
                  autoComplete="username"
                  className="w-full pl-12 pr-4 py-3.5 bg-transparent text-white placeholder-white/40 outline-none text-sm font-medium rounded-xl"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-white/80 mb-2">{t.password}</label>
              <div className={`relative rounded-xl border-2 transition-all duration-200 ${focusedField === 'password' ? 'border-white/50 bg-white/20' : 'border-white/20 bg-white/10'}`}>
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 text-lg">🔑</span>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder={t.passwordPlaceholder}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  required
                  autoComplete="current-password"
                  className="w-full pl-12 pr-12 py-3.5 bg-transparent text-white placeholder-white/40 outline-none text-sm font-medium rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors text-sm"
                  tabIndex={-1}
                >
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* Demo hint */}
            <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-3">
              <p className="text-white/60 text-xs font-medium mb-1">{t.demoCredentials}</p>
              <p className="text-white/70 text-xs">
                {t.username}: <span className="text-white font-mono font-bold">admin</span> &nbsp;|&nbsp;
                {t.password}: <span className="text-white font-mono font-bold">campus2024</span>
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full relative bg-gradient-to-r from-white/20 to-white/10 hover:from-white/30 hover:to-white/20 disabled:opacity-50 border border-white/30 text-white font-bold py-4 rounded-xl transition-all shadow-lg active:scale-[0.98] text-sm tracking-wide overflow-hidden"
            >
              <span className={`flex items-center justify-center gap-2 transition-all ${loading ? 'opacity-0' : 'opacity-100'}`}>
                🚀 {t.signIn}
              </span>
              {loading && (
                <span className="absolute inset-0 flex items-center justify-center gap-2">
                  <svg className="animate-spin w-5 h-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>{t.signingIn}</span>
                </span>
              )}
            </button>

            <div className="text-center pt-1">
              <Link to="/" className="text-white/50 hover:text-white text-sm transition-colors inline-flex items-center gap-1">
                {t.backToForm}
              </Link>
            </div>
          </form>
        </div>

        <p className="text-center text-white/30 text-xs mt-6">{t.authorizedOnly}</p>
      </div>
    </div>
  );
}
