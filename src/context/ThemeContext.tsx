import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type ThemeId = 'light' | 'dark' | 'ocean' | 'purple';

export interface Theme {
  id: ThemeId;
  name: string;
  emoji: string;
  // Page backgrounds
  pageBg: string;
  cardBg: string;
  cardBorder: string;
  // Text
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  // Header
  headerBg: string;
  headerBorder: string;
  // Inputs
  inputBg: string;
  inputBorder: string;
  inputFocus: string;
  inputText: string;
  inputPlaceholder: string;
  // Primary accent
  accentGradient: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  // Sidebar
  sidebarBg: string;
  sidebarActive: string;
  sidebarHover: string;
  sidebarText: string;
  sidebarMuted: string;
  // Stat cards
  statCardBg: string;
  statCardBorder: string;
  // Table
  tableHeaderBg: string;
  tableRowHover: string;
  tableRowHighlight: string;
  tableDivide: string;
  // Scrollbar
  scrollbarThumb: string;
  // Select / dropdown
  selectBg: string;
  selectText: string;
  // Modals
  modalBg: string;
  modalOverlay: string;
  // Misc
  dividerColor: string;
  badgeNeutralBg: string;
  badgeNeutralText: string;
}

const themes: Record<ThemeId, Theme> = {
  light: {
    id: 'light',
    name: 'Light',
    emoji: '☀️',
    pageBg: 'bg-gradient-to-br from-slate-50 via-white to-blue-50',
    cardBg: 'bg-white',
    cardBorder: 'border-gray-100',
    textPrimary: 'text-gray-900',
    textSecondary: 'text-gray-700',
    textMuted: 'text-gray-400',
    headerBg: 'bg-white/80 backdrop-blur-md',
    headerBorder: 'border-gray-200',
    inputBg: 'bg-gray-50 focus:bg-white',
    inputBorder: 'border-gray-200 focus:border-blue-400',
    inputFocus: 'focus:ring-blue-50',
    inputText: 'text-gray-900',
    inputPlaceholder: 'placeholder-gray-400',
    accentGradient: 'from-blue-600 to-indigo-600',
    accentText: 'text-blue-600',
    accentBg: 'bg-blue-50',
    accentBorder: 'border-blue-100',
    sidebarBg: 'bg-white',
    sidebarActive: 'bg-blue-50 text-blue-700 border-blue-200',
    sidebarHover: 'hover:bg-gray-50',
    sidebarText: 'text-gray-700',
    sidebarMuted: 'text-gray-400',
    statCardBg: 'bg-white',
    statCardBorder: 'border-gray-100',
    tableHeaderBg: 'bg-gray-50',
    tableRowHover: 'hover:bg-gray-50/50',
    tableRowHighlight: 'bg-red-50/40',
    tableDivide: 'divide-gray-50',
    scrollbarThumb: '#d1d5db',
    selectBg: 'bg-gray-50',
    selectText: 'text-gray-900',
    modalBg: 'bg-white',
    modalOverlay: 'bg-black/40',
    dividerColor: 'border-gray-100',
    badgeNeutralBg: 'bg-gray-100',
    badgeNeutralText: 'text-gray-600',
  },
  dark: {
    id: 'dark',
    name: 'Dark',
    emoji: '🌙',
    pageBg: 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950',
    cardBg: 'bg-gray-800',
    cardBorder: 'border-gray-700',
    textPrimary: 'text-gray-100',
    textSecondary: 'text-gray-300',
    textMuted: 'text-gray-500',
    headerBg: 'bg-gray-900/90 backdrop-blur-md',
    headerBorder: 'border-gray-700',
    inputBg: 'bg-gray-700 focus:bg-gray-600',
    inputBorder: 'border-gray-600 focus:border-blue-400',
    inputFocus: 'focus:ring-blue-900',
    inputText: 'text-gray-100',
    inputPlaceholder: 'placeholder-gray-500',
    accentGradient: 'from-blue-500 to-indigo-500',
    accentText: 'text-blue-400',
    accentBg: 'bg-blue-900/40',
    accentBorder: 'border-blue-700',
    sidebarBg: 'bg-gray-900',
    sidebarActive: 'bg-blue-900/60 text-blue-300 border-blue-700',
    sidebarHover: 'hover:bg-gray-800',
    sidebarText: 'text-gray-300',
    sidebarMuted: 'text-gray-600',
    statCardBg: 'bg-gray-800',
    statCardBorder: 'border-gray-700',
    tableHeaderBg: 'bg-gray-900',
    tableRowHover: 'hover:bg-gray-700/40',
    tableRowHighlight: 'bg-red-900/20',
    tableDivide: 'divide-gray-700',
    scrollbarThumb: '#4b5563',
    selectBg: 'bg-gray-700',
    selectText: 'text-gray-100',
    modalBg: 'bg-gray-800',
    modalOverlay: 'bg-black/60',
    dividerColor: 'border-gray-700',
    badgeNeutralBg: 'bg-gray-700',
    badgeNeutralText: 'text-gray-300',
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean',
    emoji: '🌊',
    pageBg: 'bg-gradient-to-br from-cyan-950 via-teal-900 to-cyan-950',
    cardBg: 'bg-teal-800/80',
    cardBorder: 'border-teal-700',
    textPrimary: 'text-cyan-50',
    textSecondary: 'text-cyan-200',
    textMuted: 'text-teal-400',
    headerBg: 'bg-teal-900/90 backdrop-blur-md',
    headerBorder: 'border-teal-700',
    inputBg: 'bg-teal-900/60 focus:bg-teal-900',
    inputBorder: 'border-teal-600 focus:border-cyan-400',
    inputFocus: 'focus:ring-cyan-900',
    inputText: 'text-cyan-50',
    inputPlaceholder: 'placeholder-teal-500',
    accentGradient: 'from-cyan-500 to-teal-500',
    accentText: 'text-cyan-400',
    accentBg: 'bg-cyan-900/40',
    accentBorder: 'border-cyan-700',
    sidebarBg: 'bg-teal-950',
    sidebarActive: 'bg-cyan-800/60 text-cyan-200 border-cyan-600',
    sidebarHover: 'hover:bg-teal-800/50',
    sidebarText: 'text-cyan-200',
    sidebarMuted: 'text-teal-500',
    statCardBg: 'bg-teal-800/60',
    statCardBorder: 'border-teal-600',
    tableHeaderBg: 'bg-teal-900/80',
    tableRowHover: 'hover:bg-teal-700/30',
    tableRowHighlight: 'bg-red-900/25',
    tableDivide: 'divide-teal-700',
    scrollbarThumb: '#0d9488',
    selectBg: 'bg-teal-900',
    selectText: 'text-cyan-100',
    modalBg: 'bg-teal-800',
    modalOverlay: 'bg-teal-950/70',
    dividerColor: 'border-teal-700',
    badgeNeutralBg: 'bg-teal-700',
    badgeNeutralText: 'text-cyan-200',
  },
  purple: {
    id: 'purple',
    name: 'Purple',
    emoji: '💜',
    pageBg: 'bg-gradient-to-br from-purple-950 via-violet-900 to-purple-950',
    cardBg: 'bg-violet-800/80',
    cardBorder: 'border-violet-700',
    textPrimary: 'text-purple-50',
    textSecondary: 'text-purple-200',
    textMuted: 'text-violet-400',
    headerBg: 'bg-violet-900/90 backdrop-blur-md',
    headerBorder: 'border-violet-700',
    inputBg: 'bg-violet-900/60 focus:bg-violet-900',
    inputBorder: 'border-violet-600 focus:border-purple-400',
    inputFocus: 'focus:ring-purple-900',
    inputText: 'text-purple-50',
    inputPlaceholder: 'placeholder-violet-500',
    accentGradient: 'from-purple-500 to-violet-500',
    accentText: 'text-purple-400',
    accentBg: 'bg-purple-900/40',
    accentBorder: 'border-purple-700',
    sidebarBg: 'bg-purple-950',
    sidebarActive: 'bg-violet-800/60 text-violet-200 border-violet-500',
    sidebarHover: 'hover:bg-violet-800/50',
    sidebarText: 'text-violet-200',
    sidebarMuted: 'text-violet-500',
    statCardBg: 'bg-violet-800/60',
    statCardBorder: 'border-violet-600',
    tableHeaderBg: 'bg-violet-900/80',
    tableRowHover: 'hover:bg-violet-700/30',
    tableRowHighlight: 'bg-red-900/25',
    tableDivide: 'divide-violet-700',
    scrollbarThumb: '#7c3aed',
    selectBg: 'bg-violet-900',
    selectText: 'text-violet-100',
    modalBg: 'bg-violet-800',
    modalOverlay: 'bg-purple-950/70',
    dividerColor: 'border-violet-700',
    badgeNeutralBg: 'bg-violet-700',
    badgeNeutralText: 'text-violet-200',
  },
};

export const allThemes = Object.values(themes);

interface ThemeContextValue {
  theme: Theme;
  setTheme: (id: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: themes.light,
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    return (localStorage.getItem('campus_theme') as ThemeId) || 'light';
  });

  useEffect(() => {
    localStorage.setItem('campus_theme', themeId);
  }, [themeId]);

  return (
    <ThemeContext.Provider value={{ theme: themes[themeId], setTheme: setThemeId }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
