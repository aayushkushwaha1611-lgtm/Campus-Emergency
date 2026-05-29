import { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { EmergencyReport, Status, Category } from '../types';
import { getReports, updateReportStatus, getNextStatus, clearAdminSession } from '../store';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import ThemeLangToggle from '../components/ThemeLangToggle';

const allCategories: Category[] = ['Medical', 'Lab Issue', 'Harassment', 'Infrastructure', 'Security'];
const categoryIcons: Record<Category, string> = {
  Medical: '🏥', 'Lab Issue': '🔬', Harassment: '🛡️', Infrastructure: '🏗️', Security: '🔒',
};
const barColors = ['#EF4444', '#8B5CF6', '#F97316', '#14B8A6', '#F43F5E'];

type SidebarTab = 'overview' | 'reports' | 'analytics' | 'settings';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { t } = useLanguage();
  const [reports, setReports] = useState<EmergencyReport[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<Status | 'All'>('All');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'All'>('All');
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [activeTab, setActiveTab] = useState<SidebarTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const prevCountRef = useRef(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const isDark = theme.id !== 'light';

  const loadReports = useCallback(() => {
    const r = getReports();
    if (r.length > prevCountRef.current && prevCountRef.current > 0) playAlertSound();
    prevCountRef.current = r.length;
    setReports(r);
  }, []);

  const playAlertSound = () => {
    try {
      if (!audioContextRef.current)
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.setValueAtTime(660, ctx.currentTime + 0.1);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.4);
    } catch { /* silent */ }
  };

  useEffect(() => {
    loadReports();
    const handler = () => loadReports();
    window.addEventListener('reports-updated', handler);
    window.addEventListener('storage', handler);
    const iv = setInterval(loadReports, 2000);
    return () => { window.removeEventListener('reports-updated', handler); window.removeEventListener('storage', handler); clearInterval(iv); };
  }, [loadReports]);

  const handleStatusChange = (id: string, currentStatus: Status) => {
    if (currentStatus === 'Resolved') return;
    updateReportStatus(id, getNextStatus(currentStatus));
    loadReports();
  };

  const handleLogout = () => { clearAdminSession(); navigate('/admin-login'); };

  const filtered = reports.filter((r) => {
    const q = search.toLowerCase();
    const matchSearch = q === '' || r.category.toLowerCase().includes(q) || r.location.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || (r.phone && r.phone.includes(q));
    const matchStatus = statusFilter === 'All' || r.status === statusFilter;
    const matchCat = categoryFilter === 'All' || r.category === categoryFilter;
    return matchSearch && matchStatus && matchCat;
  });

  const total = reports.length;
  const pending = reports.filter((r) => r.status === 'Pending').length;
  const inProgress = reports.filter((r) => r.status === 'In Progress').length;
  const resolved = reports.filter((r) => r.status === 'Resolved').length;
  const categoryCounts = allCategories.map((c) => reports.filter((r) => r.category === c).length);
  const maxCount = Math.max(...categoryCounts, 1);

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  // Status badge styles (always consistent regardless of theme)
  const statusBadge: Record<Status, string> = {
    Pending: 'bg-red-500/20 text-red-400 border border-red-500/30',
    'In Progress': 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
    Resolved: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
  };
  const statusDot: Record<Status, string> = {
    Pending: 'bg-red-400', 'In Progress': 'bg-amber-400', Resolved: 'bg-emerald-400',
  };

  const navItems: { id: SidebarTab; icon: string; label: string }[] = [
    { id: 'overview', icon: '🏠', label: t.overview },
    { id: 'reports', icon: '📋', label: t.reports },
    { id: 'analytics', icon: '📊', label: t.analytics },
    { id: 'settings', icon: '⚙️', label: t.settings },
  ];

  const sidebarItemClass = (id: SidebarTab) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer w-full text-left border ${
      activeTab === id ? theme.sidebarActive : `border-transparent ${theme.sidebarText} ${theme.sidebarHover}`
    }`;

  return (
    <div className={`min-h-screen ${theme.pageBg} transition-all duration-300 flex`}>
      {/* ── Sidebar ── */}
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`fixed top-0 left-0 h-full z-40 w-64 flex flex-col transition-transform duration-300 border-r ${theme.sidebarBg} ${theme.cardBorder} ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:h-auto lg:z-auto`}>
        {/* Sidebar Logo */}
        <div className={`px-5 py-5 border-b ${theme.cardBorder}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white text-lg">🚨</span>
            </div>
            <div>
              <p className={`text-sm font-bold leading-tight ${theme.textPrimary}`}>Campus Emergency</p>
              <p className={`text-[10px] ${theme.textMuted}`}>{t.campusSystem}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <p className={`text-[10px] font-bold uppercase tracking-widest px-4 mb-2 ${theme.sidebarMuted}`}>Menu</p>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={sidebarItemClass(item.id)}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
              {item.id === 'reports' && pending > 0 && (
                <span className="ml-auto bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {pending}
                </span>
              )}
            </button>
          ))}

          <div className={`h-px my-3 ${theme.dividerColor}`} />
          <p className={`text-[10px] font-bold uppercase tracking-widest px-4 mb-2 ${theme.sidebarMuted}`}>Quick Stats</p>

          {/* Mini stats in sidebar */}
          <div className={`rounded-xl p-3 border ${theme.statCardBg} ${theme.cardBorder} space-y-2.5 mx-1`}>
            {[
              { label: t.totalRequests, val: total, color: 'text-blue-400' },
              { label: t.pending, val: pending, color: 'text-red-400' },
              { label: t.inProgress, val: inProgress, color: 'text-amber-400' },
              { label: t.resolved, val: resolved, color: 'text-emerald-400' },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between">
                <span className={`text-xs ${theme.textMuted}`}>{s.label}</span>
                <span className={`text-sm font-bold ${s.color}`}>{s.val}</span>
              </div>
            ))}
          </div>
        </nav>

        {/* Sidebar footer */}
        <div className={`px-3 pb-4 pt-3 border-t ${theme.cardBorder}`}>
          <div className={`flex items-center gap-2 px-4 py-3 rounded-xl mb-2 ${theme.badgeNeutralBg}`}>
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">A</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-xs font-semibold ${theme.textPrimary}`}>admin</p>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                <p className={`text-[10px] ${theme.textMuted}`}>Online</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all border border-transparent hover:border-red-500/20"
          >
            <span>🚪</span>
            <span>{t.signOut}</span>
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className={`${theme.headerBg} border-b ${theme.headerBorder} sticky top-0 z-20 transition-all`}>
          <div className="px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
            {/* Hamburger (mobile) */}
            <button
              onClick={() => setSidebarOpen(true)}
              className={`lg:hidden w-9 h-9 flex items-center justify-center rounded-xl border ${theme.cardBorder} ${theme.cardBg} ${theme.textSecondary}`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <div className="flex-1">
              <h1 className={`text-base font-bold ${theme.textPrimary}`}>
                {navItems.find((n) => n.id === activeTab)?.label ?? t.dashboard}
              </h1>
              <p className={`text-xs ${theme.textMuted}`}>{t.campusSystem}</p>
            </div>

            <div className="flex items-center gap-2">
              <ThemeLangToggle variant={isDark ? 'dark' : 'light'} />
              <Link
                to="/"
                className={`hidden sm:flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-xl border transition-all ${theme.badgeNeutralBg} ${theme.badgeNeutralText} ${theme.cardBorder}`}
              >
                <span>←</span>
                <span>Report Form</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 sm:px-6 py-6 space-y-6 overflow-auto">

          {/* ── OVERVIEW TAB ── */}
          {activeTab === 'overview' && (
            <>
              {/* Stat Cards */}
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                <StatCard label={t.totalRequests} count={total} icon="📋" gradient="from-blue-500 to-blue-600" shadow="shadow-blue-500/20" theme={theme} />
                <StatCard label={t.pending} count={pending} icon="⏳" gradient="from-red-500 to-red-600" shadow="shadow-red-500/20" theme={theme} />
                <StatCard label={t.inProgress} count={inProgress} icon="⚡" gradient="from-amber-400 to-amber-500" shadow="shadow-amber-500/20" theme={theme} />
                <StatCard label={t.resolved} count={resolved} icon="✅" gradient="from-emerald-500 to-emerald-600" shadow="shadow-emerald-500/20" theme={theme} />
              </div>

              {/* Recent Reports (last 5) */}
              <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl overflow-hidden shadow-sm`}>
                <div className={`px-5 py-4 border-b ${theme.cardBorder} flex items-center justify-between`}>
                  <h3 className={`font-semibold text-sm ${theme.textPrimary}`}>⚡ Recent Reports</h3>
                  <button onClick={() => setActiveTab('reports')} className={`text-xs font-medium ${theme.accentText} hover:opacity-75`}>
                    View All →
                  </button>
                </div>
                {reports.slice(0, 5).map((r) => (
                  <div key={r.id} className={`px-5 py-3.5 border-b ${theme.tableDivide} flex items-center gap-3 ${theme.tableRowHover} transition-all ${r.priority === 'High' && r.status !== 'Resolved' ? theme.tableRowHighlight : ''}`}>
                    <div className={`w-2 h-2 rounded-full ${statusDot[r.status]} shrink-0`} />
                    <span className={`font-mono text-xs ${theme.textMuted}`}>#{r.id}</span>
                    <span className={`text-sm font-medium flex-1 truncate ${theme.textSecondary}`}>{r.category}</span>
                    <span className={`text-xs ${theme.textMuted} shrink-0`}>📍 {r.location}</span>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${statusBadge[r.status]}`}>
                      {r.status}
                    </span>
                  </div>
                ))}
                {reports.length === 0 && (
                  <div className={`py-12 text-center ${theme.textMuted}`}>
                    <p className="text-4xl mb-2">📭</p>
                    <p className="text-sm">{t.noReports}</p>
                  </div>
                )}
              </div>

              {/* Bar Chart on Overview */}
              {reports.length > 0 && <BarChart categoryCounts={categoryCounts} maxCount={maxCount} theme={theme} t={t} />}
            </>
          )}

          {/* ── REPORTS TAB ── */}
          {activeTab === 'reports' && (
            <>
              {/* Filters */}
              <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-4 flex flex-col sm:flex-row gap-3 shadow-sm`}>
                <div className="flex-1 relative">
                  <span className={`absolute left-3 top-1/2 -translate-y-1/2 ${theme.textMuted}`}>🔍</span>
                  <input
                    type="text"
                    placeholder={t.searchPlaceholder}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className={`w-full pl-9 pr-4 py-2.5 border rounded-xl text-sm outline-none transition-all ${theme.inputBg} ${theme.inputBorder} ${theme.inputText} ${theme.inputPlaceholder} focus:ring-2 ${theme.inputFocus}`}
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as Status | 'All')}
                  className={`px-4 py-2.5 border rounded-xl text-sm outline-none cursor-pointer ${theme.selectBg} ${theme.selectText} ${theme.inputBorder}`}
                >
                  <option value="All">{t.allStatus}</option>
                  <option value="Pending">{t.pending}</option>
                  <option value="In Progress">{t.inProgress}</option>
                  <option value="Resolved">{t.resolved}</option>
                </select>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as Category | 'All')}
                  className={`px-4 py-2.5 border rounded-xl text-sm outline-none cursor-pointer ${theme.selectBg} ${theme.selectText} ${theme.inputBorder}`}
                >
                  <option value="All">{t.allCategories}</option>
                  {allCategories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Table Card */}
              <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl overflow-hidden shadow-sm`}>
                {filtered.length === 0 ? (
                  <div className="py-20 text-center">
                    <div className={`text-5xl mb-3 opacity-30`}>📭</div>
                    <p className={`font-medium ${theme.textMuted}`}>{t.noReports}</p>
                    <p className={`text-xs mt-1 ${theme.textMuted} opacity-60`}>
                      {reports.length === 0 ? t.noReportsDesc : t.noReportsFilter}
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Desktop Table */}
                    <div className="hidden lg:block overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className={`${theme.tableHeaderBg} border-b ${theme.cardBorder}`}>
                            {[t.id, t.cat, t.loc, t.desc, t.phone, t.priority, t.status, t.time, t.action].map((h) => (
                              <th key={h} className={`text-left px-4 py-3.5 font-semibold text-xs uppercase tracking-wider whitespace-nowrap ${theme.textMuted}`}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className={`divide-y ${theme.tableDivide}`}>
                          {filtered.map((r) => (
                            <tr key={r.id} className={`transition-colors ${theme.tableRowHover} ${r.priority === 'High' && r.status !== 'Resolved' ? theme.tableRowHighlight : ''}`}>
                              <td className={`px-4 py-3.5 font-mono text-xs whitespace-nowrap ${theme.textMuted}`}>
                                #{r.id}{r.anonymous && <span className="ml-1" title="Anonymous">👤</span>}
                              </td>
                              <td className="px-4 py-3.5">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${theme.badgeNeutralBg} ${theme.textSecondary}`}>
                                  <span>{categoryIcons[r.category]}</span>
                                  <span>{r.category}</span>
                                </span>
                              </td>
                              <td className={`px-4 py-3.5 text-sm whitespace-nowrap ${theme.textSecondary}`}>📍 {r.location}</td>
                              <td className={`px-4 py-3.5 text-sm max-w-[180px] truncate ${theme.textMuted}`}>{r.description}</td>
                              <td className="px-4 py-3.5 text-sm whitespace-nowrap">
                                {r.anonymous ? (
                                  <span className={`text-xs italic ${theme.textMuted}`}>{t.hidden}</span>
                                ) : r.phone ? (
                                  <a href={`tel:${r.phone.replace(/\s+/g, '')}`} className={`${theme.accentText} hover:underline font-mono text-xs flex items-center gap-1`}>
                                    📞 {r.phone}
                                  </a>
                                ) : (
                                  <span className={`text-xs italic ${theme.textMuted}`}>{t.notProvided}</span>
                                )}
                              </td>
                              <td className="px-4 py-3.5">
                                {r.priority === 'High' ? (
                                  <span className="inline-flex items-center gap-1 text-red-400 text-xs font-bold">
                                    <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
                                    {t.highPriority}
                                  </span>
                                ) : (
                                  <span className={`text-xs font-medium ${theme.textMuted}`}>{t.normal}</span>
                                )}
                              </td>
                              <td className="px-4 py-3.5">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${statusBadge[r.status]}`}>
                                  <span className={`w-1.5 h-1.5 rounded-full ${statusDot[r.status]}`} />
                                  {r.status}
                                </span>
                              </td>
                              <td className={`px-4 py-3.5 text-xs whitespace-nowrap ${theme.textMuted}`}>{formatTime(r.timestamp)}</td>
                              <td className="px-4 py-3.5 text-center">
                                {r.status !== 'Resolved' ? (
                                  <button
                                    onClick={() => handleStatusChange(r.id, r.status)}
                                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all active:scale-95 whitespace-nowrap ${theme.accentBg} ${theme.accentText} border ${theme.accentBorder} hover:opacity-80`}
                                  >
                                    {r.status === 'Pending' ? t.start : t.resolve}
                                  </button>
                                ) : (
                                  <span className="text-emerald-400 text-xs font-medium">{t.done}</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile Cards */}
                    <div className={`lg:hidden divide-y ${theme.tableDivide}`}>
                      {filtered.map((r) => (
                        <div key={r.id} className={`p-4 ${r.priority === 'High' && r.status !== 'Resolved' ? theme.tableRowHighlight : ''}`}>
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`font-mono text-xs ${theme.textMuted}`}>#{r.id}</span>
                              <span className={`px-2 py-0.5 rounded-md text-xs font-semibold ${theme.badgeNeutralBg} ${theme.textSecondary}`}>
                                {categoryIcons[r.category]} {r.category}
                              </span>
                              {r.anonymous && <span className={`text-xs ${theme.textMuted}`}>👤 {t.anon}</span>}
                            </div>
                            {r.priority === 'High' && (
                              <span className="inline-flex items-center gap-1 text-red-400 text-[10px] font-bold">
                                <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse" />
                                {t.highPriority}
                              </span>
                            )}
                          </div>
                          <p className={`text-sm mb-1 ${theme.textSecondary}`}>📍 {r.location}</p>
                          <p className={`text-sm mb-2 line-clamp-2 ${theme.textMuted}`}>{r.description}</p>
                          <p className={`text-xs mb-3 ${theme.textMuted}`}>
                            {r.anonymous ? (
                              <span className="italic">{t.hidden}</span>
                            ) : r.phone ? (
                              <a href={`tel:${r.phone.replace(/\s+/g, '')}`} className={`${theme.accentText} hover:underline`}>📞 {r.phone}</a>
                            ) : (
                              <span className="italic">{t.notProvided}</span>
                            )}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${statusBadge[r.status]}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${statusDot[r.status]}`} />
                                {r.status}
                              </span>
                              <span className={`text-[10px] ${theme.textMuted}`}>{formatTime(r.timestamp)}</span>
                            </div>
                            {r.status !== 'Resolved' ? (
                              <button
                                onClick={() => handleStatusChange(r.id, r.status)}
                                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${theme.accentBg} ${theme.accentText} border ${theme.accentBorder}`}
                              >
                                {r.status === 'Pending' ? t.start : t.resolve}
                              </button>
                            ) : (
                              <span className="text-emerald-400 text-xs font-medium">{t.done}</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <p className={`text-center text-xs ${theme.textMuted} pb-2`}>
                {t.showingOf} {filtered.length} / {total} {t.autoRefresh}
              </p>
            </>
          )}

          {/* ── ANALYTICS TAB ── */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              {/* Big stat row */}
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                <StatCard label={t.totalRequests} count={total} icon="📋" gradient="from-blue-500 to-blue-600" shadow="shadow-blue-500/20" theme={theme} />
                <StatCard label={t.pending} count={pending} icon="⏳" gradient="from-red-500 to-red-600" shadow="shadow-red-500/20" theme={theme} />
                <StatCard label={t.inProgress} count={inProgress} icon="⚡" gradient="from-amber-400 to-amber-500" shadow="shadow-amber-500/20" theme={theme} />
                <StatCard label={t.resolved} count={resolved} icon="✅" gradient="from-emerald-500 to-emerald-600" shadow="shadow-emerald-500/20" theme={theme} />
              </div>

              <BarChart categoryCounts={categoryCounts} maxCount={maxCount} theme={theme} t={t} />

              {/* Priority breakdown */}
              <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-5 shadow-sm`}>
                <h3 className={`text-sm font-semibold mb-4 ${theme.textPrimary}`}>⚠️ Priority Breakdown</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'High Priority', count: reports.filter(r => r.priority === 'High').length, color: 'from-red-500 to-rose-600', icon: '🔴' },
                    { label: 'Normal Priority', count: reports.filter(r => r.priority === 'Normal').length, color: 'from-blue-500 to-indigo-600', icon: '🔵' },
                  ].map((p) => (
                    <div key={p.label} className={`${theme.badgeNeutralBg} rounded-xl p-4 border ${theme.cardBorder}`}>
                      <p className="text-2xl mb-1">{p.icon}</p>
                      <p className={`text-3xl font-bold ${theme.textPrimary}`}>{p.count}</p>
                      <p className={`text-xs ${theme.textMuted} mt-0.5`}>{p.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status breakdown with progress bars */}
              <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-5 shadow-sm`}>
                <h3 className={`text-sm font-semibold mb-4 ${theme.textPrimary}`}>📈 Status Distribution</h3>
                {[
                  { label: t.pending, count: pending, color: 'bg-red-400', textColor: 'text-red-400' },
                  { label: t.inProgress, count: inProgress, color: 'bg-amber-400', textColor: 'text-amber-400' },
                  { label: t.resolved, count: resolved, color: 'bg-emerald-400', textColor: 'text-emerald-400' },
                ].map((s) => (
                  <div key={s.label} className="mb-4 last:mb-0">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className={`text-xs font-medium ${theme.textSecondary}`}>{s.label}</span>
                      <span className={`text-xs font-bold ${s.textColor}`}>{s.count} ({total > 0 ? Math.round((s.count / total) * 100) : 0}%)</span>
                    </div>
                    <div className={`w-full h-2.5 rounded-full ${theme.badgeNeutralBg}`}>
                      <div
                        className={`h-2.5 rounded-full ${s.color} transition-all duration-700`}
                        style={{ width: total > 0 ? `${(s.count / total) * 100}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── SETTINGS TAB ── */}
          {activeTab === 'settings' && (
            <div className="space-y-5 max-w-2xl">
              <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-6 shadow-sm`}>
                <h3 className={`text-base font-bold mb-1 ${theme.textPrimary}`}>🎨 {t.themes}</h3>
                <p className={`text-sm mb-4 ${theme.textMuted}`}>Choose your preferred visual theme</p>
                <ThemeLangToggle variant={isDark ? 'dark' : 'light'} />
              </div>

              <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-6 shadow-sm`}>
                <h3 className={`text-base font-bold mb-1 ${theme.textPrimary}`}>🌐 {t.language}</h3>
                <p className={`text-sm mb-4 ${theme.textMuted}`}>Select interface language</p>
                <ThemeLangToggle variant={isDark ? 'dark' : 'light'} />
              </div>

              <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-6 shadow-sm`}>
                <h3 className={`text-base font-bold mb-1 ${theme.textPrimary}`}>🔐 Account</h3>
                <p className={`text-sm mb-4 ${theme.textMuted}`}>Admin account settings</p>
                <div className={`flex items-center gap-3 p-4 rounded-xl ${theme.badgeNeutralBg} border ${theme.cardBorder} mb-3`}>
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">A</span>
                  </div>
                  <div>
                    <p className={`font-semibold text-sm ${theme.textPrimary}`}>admin</p>
                    <p className={`text-xs ${theme.textMuted}`}>Super Administrator</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                    <span className={`text-xs ${theme.textMuted}`}>Active</span>
                  </div>
                </div>
                <button
                  onClick={() => setShowLogoutConfirm(true)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 border border-red-500/20 hover:bg-red-500/10 transition-all"
                >
                  <span>🚪</span> {t.signOut}
                </button>
              </div>

              <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-6 shadow-sm`}>
                <h3 className={`text-base font-bold mb-1 ${theme.textPrimary}`}>ℹ️ System Info</h3>
                <p className={`text-sm mb-4 ${theme.textMuted}`}>Application details</p>
                <div className="space-y-2">
                  {[
                    ['Version', '2.0.0'],
                    ['Total Reports', total.toString()],
                    ['Storage', 'Local Storage'],
                    ['Auth', 'Session-based (2h)'],
                  ].map(([k, v]) => (
                    <div key={k} className={`flex justify-between py-2 border-b ${theme.dividerColor} last:border-0`}>
                      <span className={`text-xs ${theme.textMuted}`}>{k}</span>
                      <span className={`text-xs font-semibold ${theme.textSecondary}`}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Logout Confirm Modal */}
      {showLogoutConfirm && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center ${theme.modalOverlay} backdrop-blur-sm animate-fade-in`}>
          <div className={`${theme.modalBg} border ${theme.cardBorder} rounded-2xl shadow-2xl p-6 max-w-sm w-full mx-4`}>
            <div className="text-center mb-5">
              <div className={`w-14 h-14 ${theme.badgeNeutralBg} rounded-full flex items-center justify-center mx-auto mb-3`}>
                <span className="text-3xl">👋</span>
              </div>
              <h3 className={`text-lg font-bold ${theme.textPrimary}`}>{t.signOutConfirm}</h3>
              <p className={`text-sm mt-1 ${theme.textMuted}`}>{t.signOutDesc}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className={`flex-1 px-4 py-2.5 border-2 font-semibold rounded-xl transition-all text-sm ${theme.cardBorder} ${theme.textSecondary} ${theme.sidebarHover}`}
              >
                {t.cancel}
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition-all text-sm"
              >
                {t.signOut}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── StatCard ──────────────────────────────────
function StatCard({ label, count, icon, gradient, shadow, theme }: {
  label: string; count: number; icon: string; gradient: string; shadow: string; theme: any;
}) {
  return (
    <div className={`${theme.statCardBg} border ${theme.statCardBorder} rounded-2xl p-4 sm:p-5 flex items-center gap-4 shadow-sm transition-all hover:shadow-md`}>
      <div className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center shadow-lg ${shadow} shrink-0`}>
        <span className="text-xl">{icon}</span>
      </div>
      <div>
        <p className={`text-2xl sm:text-3xl font-black ${theme.textPrimary}`}>{count}</p>
        <p className={`text-xs font-medium mt-0.5 ${theme.textMuted}`}>{label}</p>
      </div>
    </div>
  );
}

// ── BarChart ──────────────────────────────────
function BarChart({ categoryCounts, maxCount, theme, t }: {
  categoryCounts: number[]; maxCount: number; theme: any; t: any;
}) {
  return (
    <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-5 sm:p-6 shadow-sm`}>
      <h3 className={`text-sm font-semibold mb-5 ${theme.textPrimary}`}>📊 {t.reportsByCategory}</h3>
      <div className="flex items-end gap-3 sm:gap-5 h-40">
        {allCategories.map((cat, i) => (
          <div key={cat} className="flex-1 flex flex-col items-center gap-1.5">
            <span className={`text-xs font-bold ${theme.textPrimary}`}>
              {categoryCounts[i] > 0 ? categoryCounts[i] : ''}
            </span>
            <div
              className="w-full rounded-t-lg transition-all duration-700 min-h-[4px]"
              style={{
                height: `${(categoryCounts[i] / maxCount) * 100}%`,
                backgroundColor: barColors[i],
                opacity: categoryCounts[i] > 0 ? 0.9 : 0.15,
              }}
            />
            <div className="text-center">
              <span className="text-lg block">{Object.values({ Medical: '🏥', 'Lab Issue': '🔬', Harassment: '🛡️', Infrastructure: '🏗️', Security: '🔒' })[i]}</span>
              <span className={`text-[9px] sm:text-[10px] block leading-tight mt-0.5 ${theme.textMuted}`}>{cat}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
