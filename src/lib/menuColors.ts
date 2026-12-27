import type { PageRoute } from '../types/app';

export interface MenuColorTheme {
  /** Solid vibrant active state for sub-menu tabs / buttons */
  active: string;
  /** Tinted resting state with hover feedback for sub-menu tabs / buttons */
  inactive: string;
  /** Soft colored card surface & border for Home module cards */
  card: string;
  /** Colored accent strip at top of Home module card */
  accentBar: string;
  /** Colored icon container inside Home module card */
  iconBox: string;
  /** Colored footer label inside Home module card */
  metaText: string;
  /** Top navigation active button styling */
  topActive: string;
  /** Top navigation resting button styling */
  topInactive: string;
  /** Subtle badge / count pill when tab is active */
  activeBadge: string;
  /** Subtle badge / count pill when tab is inactive */
  inactiveBadge: string;
}

export const MENU_THEMES = {
  blue: {
    active: 'bg-blue-600 text-white border-blue-600 shadow-sm hover:bg-blue-700',
    inactive: 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100 hover:border-blue-300',
    card: 'border-blue-200 bg-gradient-to-br from-white via-white to-blue-50/60 hover:border-blue-500 hover:shadow-md',
    accentBar: 'bg-blue-600',
    iconBox: 'bg-blue-100 text-blue-700 group-hover:bg-blue-600 group-hover:text-white',
    metaText: 'text-blue-700',
    topActive: 'bg-blue-600 text-white shadow-sm hover:bg-blue-700',
    topInactive: 'bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-100',
    activeBadge: 'bg-blue-500/40 text-white',
    inactiveBadge: 'bg-blue-100 text-blue-800',
  },
  emerald: {
    active: 'bg-emerald-600 text-white border-emerald-600 shadow-sm hover:bg-emerald-700',
    inactive: 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100 hover:border-emerald-300',
    card: 'border-emerald-200 bg-gradient-to-br from-white via-white to-emerald-50/60 hover:border-emerald-500 hover:shadow-md',
    accentBar: 'bg-emerald-600',
    iconBox: 'bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white',
    metaText: 'text-emerald-700',
    topActive: 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700',
    topInactive: 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100',
    activeBadge: 'bg-emerald-500/40 text-white',
    inactiveBadge: 'bg-emerald-100 text-emerald-800',
  },
  violet: {
    active: 'bg-violet-600 text-white border-violet-600 shadow-sm hover:bg-violet-700',
    inactive: 'bg-violet-50 text-violet-800 border-violet-200 hover:bg-violet-100 hover:border-violet-300',
    card: 'border-violet-200 bg-gradient-to-br from-white via-white to-violet-50/60 hover:border-violet-500 hover:shadow-md',
    accentBar: 'bg-violet-600',
    iconBox: 'bg-violet-100 text-violet-700 group-hover:bg-violet-600 group-hover:text-white',
    metaText: 'text-violet-700',
    topActive: 'bg-violet-600 text-white shadow-sm hover:bg-violet-700',
    topInactive: 'bg-violet-50 text-violet-800 border border-violet-200 hover:bg-violet-100',
    activeBadge: 'bg-violet-500/40 text-white',
    inactiveBadge: 'bg-violet-100 text-violet-800',
  },
  amber: {
    active: 'bg-amber-600 text-white border-amber-600 shadow-sm hover:bg-amber-700',
    inactive: 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100 hover:border-amber-300',
    card: 'border-amber-200 bg-gradient-to-br from-white via-white to-amber-50/70 hover:border-amber-500 hover:shadow-md',
    accentBar: 'bg-amber-500',
    iconBox: 'bg-amber-100 text-amber-800 group-hover:bg-amber-500 group-hover:text-white',
    metaText: 'text-amber-800',
    topActive: 'bg-amber-600 text-white shadow-sm hover:bg-amber-700',
    topInactive: 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100',
    activeBadge: 'bg-amber-500/40 text-white',
    inactiveBadge: 'bg-amber-100 text-amber-900',
  },
  rose: {
    active: 'bg-rose-600 text-white border-rose-600 shadow-sm hover:bg-rose-700',
    inactive: 'bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100 hover:border-rose-300',
    card: 'border-rose-200 bg-gradient-to-br from-white via-white to-rose-50/60 hover:border-rose-500 hover:shadow-md',
    accentBar: 'bg-rose-600',
    iconBox: 'bg-rose-100 text-rose-700 group-hover:bg-rose-600 group-hover:text-white',
    metaText: 'text-rose-700',
    topActive: 'bg-rose-600 text-white shadow-sm hover:bg-rose-700',
    topInactive: 'bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100',
    activeBadge: 'bg-rose-500/40 text-white',
    inactiveBadge: 'bg-rose-100 text-rose-800',
  },
  cyan: {
    active: 'bg-cyan-600 text-white border-cyan-600 shadow-sm hover:bg-cyan-700',
    inactive: 'bg-cyan-50 text-cyan-800 border-cyan-200 hover:bg-cyan-100 hover:border-cyan-300',
    card: 'border-cyan-200 bg-gradient-to-br from-white via-white to-cyan-50/60 hover:border-cyan-500 hover:shadow-md',
    accentBar: 'bg-cyan-600',
    iconBox: 'bg-cyan-100 text-cyan-700 group-hover:bg-cyan-600 group-hover:text-white',
    metaText: 'text-cyan-700',
    topActive: 'bg-cyan-600 text-white shadow-sm hover:bg-cyan-700',
    topInactive: 'bg-cyan-50 text-cyan-800 border border-cyan-200 hover:bg-cyan-100',
    activeBadge: 'bg-cyan-500/40 text-white',
    inactiveBadge: 'bg-cyan-100 text-cyan-800',
  },
  fuchsia: {
    active: 'bg-fuchsia-600 text-white border-fuchsia-600 shadow-sm hover:bg-fuchsia-700',
    inactive: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200 hover:bg-fuchsia-100 hover:border-fuchsia-300',
    card: 'border-fuchsia-200 bg-gradient-to-br from-white via-white to-fuchsia-50/60 hover:border-fuchsia-500 hover:shadow-md',
    accentBar: 'bg-fuchsia-600',
    iconBox: 'bg-fuchsia-100 text-fuchsia-700 group-hover:bg-fuchsia-600 group-hover:text-white',
    metaText: 'text-fuchsia-700',
    topActive: 'bg-fuchsia-600 text-white shadow-sm hover:bg-fuchsia-700',
    topInactive: 'bg-fuchsia-50 text-fuchsia-800 border border-fuchsia-200 hover:bg-fuchsia-100',
    activeBadge: 'bg-fuchsia-500/40 text-white',
    inactiveBadge: 'bg-fuchsia-100 text-fuchsia-800',
  },
  teal: {
    active: 'bg-teal-600 text-white border-teal-600 shadow-sm hover:bg-teal-700',
    inactive: 'bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100 hover:border-teal-300',
    card: 'border-teal-200 bg-gradient-to-br from-white via-white to-teal-50/60 hover:border-teal-500 hover:shadow-md',
    accentBar: 'bg-teal-600',
    iconBox: 'bg-teal-100 text-teal-700 group-hover:bg-teal-600 group-hover:text-white',
    metaText: 'text-teal-700',
    topActive: 'bg-teal-600 text-white shadow-sm hover:bg-teal-700',
    topInactive: 'bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100',
    activeBadge: 'bg-teal-500/40 text-white',
    inactiveBadge: 'bg-teal-100 text-teal-800',
  },
  indigo: {
    active: 'bg-indigo-600 text-white border-indigo-600 shadow-sm hover:bg-indigo-700',
    inactive: 'bg-indigo-50 text-indigo-800 border-indigo-200 hover:bg-indigo-100 hover:border-indigo-300',
    card: 'border-indigo-200 bg-gradient-to-br from-white via-white to-indigo-50/60 hover:border-indigo-500 hover:shadow-md',
    accentBar: 'bg-indigo-600',
    iconBox: 'bg-indigo-100 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white',
    metaText: 'text-indigo-700',
    topActive: 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-700',
    topInactive: 'bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100',
    activeBadge: 'bg-indigo-500/40 text-white',
    inactiveBadge: 'bg-indigo-100 text-indigo-800',
  },
  orange: {
    active: 'bg-orange-600 text-white border-orange-600 shadow-sm hover:bg-orange-700',
    inactive: 'bg-orange-50 text-orange-800 border-orange-200 hover:bg-orange-100 hover:border-orange-300',
    card: 'border-orange-200 bg-gradient-to-br from-white via-white to-orange-50/60 hover:border-orange-500 hover:shadow-md',
    accentBar: 'bg-orange-500',
    iconBox: 'bg-orange-100 text-orange-700 group-hover:bg-orange-500 group-hover:text-white',
    metaText: 'text-orange-700',
    topActive: 'bg-orange-600 text-white shadow-sm hover:bg-orange-700',
    topInactive: 'bg-orange-50 text-orange-800 border border-orange-200 hover:bg-orange-100',
    activeBadge: 'bg-orange-500/40 text-white',
    inactiveBadge: 'bg-orange-100 text-orange-800',
  },
  sky: {
    active: 'bg-sky-600 text-white border-sky-600 shadow-sm hover:bg-sky-700',
    inactive: 'bg-sky-50 text-sky-800 border-sky-200 hover:bg-sky-100 hover:border-sky-300',
    card: 'border-sky-200 bg-gradient-to-br from-white via-white to-sky-50/60 hover:border-sky-500 hover:shadow-md',
    accentBar: 'bg-sky-600',
    iconBox: 'bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white',
    metaText: 'text-sky-700',
    topActive: 'bg-sky-600 text-white shadow-sm hover:bg-sky-700',
    topInactive: 'bg-sky-50 text-sky-800 border border-sky-200 hover:bg-sky-100',
    activeBadge: 'bg-sky-500/40 text-white',
    inactiveBadge: 'bg-sky-100 text-sky-800',
  },
  purple: {
    active: 'bg-purple-600 text-white border-purple-600 shadow-sm hover:bg-purple-700',
    inactive: 'bg-purple-50 text-purple-800 border-purple-200 hover:bg-purple-100 hover:border-purple-300',
    card: 'border-purple-200 bg-gradient-to-br from-white via-white to-purple-50/60 hover:border-purple-500 hover:shadow-md',
    accentBar: 'bg-purple-600',
    iconBox: 'bg-purple-100 text-purple-700 group-hover:bg-purple-600 group-hover:text-white',
    metaText: 'text-purple-700',
    topActive: 'bg-purple-600 text-white shadow-sm hover:bg-purple-700',
    topInactive: 'bg-purple-50 text-purple-800 border border-purple-200 hover:bg-purple-100',
    activeBadge: 'bg-purple-500/40 text-white',
    inactiveBadge: 'bg-purple-100 text-purple-800',
  },
  pink: {
    active: 'bg-pink-600 text-white border-pink-600 shadow-sm hover:bg-pink-700',
    inactive: 'bg-pink-50 text-pink-800 border-pink-200 hover:bg-pink-100 hover:border-pink-300',
    card: 'border-pink-200 bg-gradient-to-br from-white via-white to-pink-50/60 hover:border-pink-500 hover:shadow-md',
    accentBar: 'bg-pink-600',
    iconBox: 'bg-pink-100 text-pink-700 group-hover:bg-pink-600 group-hover:text-white',
    metaText: 'text-pink-700',
    topActive: 'bg-pink-600 text-white shadow-sm hover:bg-pink-700',
    topInactive: 'bg-pink-50 text-pink-800 border border-pink-200 hover:bg-pink-100',
    activeBadge: 'bg-pink-500/40 text-white',
    inactiveBadge: 'bg-pink-100 text-pink-800',
  },
  lime: {
    active: 'bg-lime-600 text-white border-lime-600 shadow-sm hover:bg-lime-700',
    inactive: 'bg-lime-50 text-lime-900 border-lime-200 hover:bg-lime-100 hover:border-lime-300',
    card: 'border-lime-200 bg-gradient-to-br from-white via-white to-lime-50/60 hover:border-lime-500 hover:shadow-md',
    accentBar: 'bg-lime-600',
    iconBox: 'bg-lime-100 text-lime-800 group-hover:bg-lime-600 group-hover:text-white',
    metaText: 'text-lime-800',
    topActive: 'bg-lime-600 text-white shadow-sm hover:bg-lime-700',
    topInactive: 'bg-lime-50 text-lime-900 border border-lime-200 hover:bg-lime-100',
    activeBadge: 'bg-lime-500/40 text-white',
    inactiveBadge: 'bg-lime-100 text-lime-900',
  },
  red: {
    active: 'bg-red-600 text-white border-red-600 shadow-sm hover:bg-red-700',
    inactive: 'bg-red-50 text-red-800 border-red-200 hover:bg-red-100 hover:border-red-300',
    card: 'border-red-200 bg-gradient-to-br from-white via-white to-red-50/60 hover:border-red-500 hover:shadow-md',
    accentBar: 'bg-red-600',
    iconBox: 'bg-red-100 text-red-700 group-hover:bg-red-600 group-hover:text-white',
    metaText: 'text-red-700',
    topActive: 'bg-red-600 text-white shadow-sm hover:bg-red-700',
    topInactive: 'bg-red-50 text-red-800 border border-red-200 hover:bg-red-100',
    activeBadge: 'bg-red-500/40 text-white',
    inactiveBadge: 'bg-red-100 text-red-800',
  },
} satisfies Record<string, MenuColorTheme>;

export type MenuColorName = keyof typeof MENU_THEMES;

export const MENU_COLOR_SEQUENCE: MenuColorTheme[] = [
  MENU_THEMES.blue,
  MENU_THEMES.emerald,
  MENU_THEMES.violet,
  MENU_THEMES.amber,
  MENU_THEMES.rose,
  MENU_THEMES.cyan,
  MENU_THEMES.fuchsia,
  MENU_THEMES.teal,
  MENU_THEMES.indigo,
  MENU_THEMES.orange,
  MENU_THEMES.sky,
  MENU_THEMES.purple,
  MENU_THEMES.pink,
  MENU_THEMES.lime,
  MENU_THEMES.red,
];

export function getMenuTheme(index: number): MenuColorTheme {
  return MENU_COLOR_SEQUENCE[((index % MENU_COLOR_SEQUENCE.length) + MENU_COLOR_SEQUENCE.length) % MENU_COLOR_SEQUENCE.length];
}

export const MODULE_CARD_THEMES: Partial<Record<PageRoute, MenuColorTheme>> = {
  'tata-usaha': MENU_THEMES.blue,
  'ruang-guru': MENU_THEMES.emerald,
  'ruang-murid': MENU_THEMES.violet,
  'seputar-informasi': MENU_THEMES.indigo,
  'ai-studio': MENU_THEMES.orange,
  'arsip-hp': MENU_THEMES.sky,
  'pengaturan-supabase': MENU_THEMES.purple,
  'bantuan': MENU_THEMES.pink,
};
