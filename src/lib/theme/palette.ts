import type { ColorTheme, Theme } from '@/contexts/ThemeContext';

export type ThemePalette = {
  primary: string;
  primaryMuted: string;
  primaryDeep: string;
  gradient: [string, string];
  soft: string;
  border: string;
  text: string;
  onPrimary: string;
  blobSoft: string;
};

const palettes: Record<ColorTheme, ThemePalette> = {
  pink: {
    primary: '#ec4899',
    primaryMuted: '#f472b6',
    primaryDeep: '#db2777',
    gradient: ['#f472b6', '#db2777'],
    soft: '#fdf2f8',
    border: '#fbcfe8',
    text: '#9d174d',
    onPrimary: '#ffffff',
    blobSoft: '#f9a8d4',
  },
  sky: {
    primary: '#0ea5e9',
    primaryMuted: '#38bdf8',
    primaryDeep: '#0284c7',
    gradient: ['#38bdf8', '#0284c7'],
    soft: '#f0f9ff',
    border: '#bae6fd',
    text: '#0369a1',
    onPrimary: '#ffffff',
    blobSoft: '#7dd3fc',
  },
  indigo: {
    primary: '#6366f1',
    primaryMuted: '#818cf8',
    primaryDeep: '#4f46e5',
    gradient: ['#818cf8', '#4f46e5'],
    soft: '#eef2ff',
    border: '#c7d2fe',
    text: '#4338ca',
    onPrimary: '#ffffff',
    blobSoft: '#a5b4fc',
  },
  green: {
    primary: '#22c55e',
    primaryMuted: '#4ade80',
    primaryDeep: '#16a34a',
    gradient: ['#4ade80', '#16a34a'],
    soft: '#f0fdf4',
    border: '#bbf7d0',
    text: '#15803d',
    onPrimary: '#ffffff',
    blobSoft: '#86efac',
  },
};

export function hexAlpha(hex: string, alpha: number): string {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export function getAuthBackgroundGradient(
  theme: Theme,
  colorTheme: ColorTheme,
): {
  colors: readonly [string, string, string];
  locations: readonly [number, number, number];
} {
  const p = getPalette(colorTheme);
  if (theme === 'dark') {
    return {
      colors: ['#020617', '#0f172a', '#020617'],
      locations: [0, 0.55, 1],
    } as const;
  }
  return {
    colors: [hexAlpha(p.soft, 0.82), '#ffffff', hexAlpha(p.soft, 0.62)],
    locations: [0, 0.48, 1],
  } as const;
}

export function getPalette(colorTheme: ColorTheme): ThemePalette {
  return palettes[colorTheme];
}

export function getScreenColors(theme: Theme, colorTheme: ColorTheme) {
  const palette = getPalette(colorTheme);
  const isDark = theme === 'dark';
  return {
    palette,
    background: isDark ? '#020617' : palette.soft,
    card: isDark ? 'rgba(15,23,42,0.92)' : 'rgba(255,255,255,0.95)',
    text: isDark ? '#f8fafc' : '#0f172a',
    muted: isDark ? '#94a3b8' : '#64748b',
    border: isDark ? 'rgba(148,163,184,0.25)' : palette.border,
  };
}

export function getChartColors(colorTheme: ColorTheme, isDark: boolean): string[] {
  if (isDark) return ['#475569', '#64748b', '#94a3b8', '#cbd5e1', '#e2e8f0'];
  const colors: Record<ColorTheme, string[]> = {
    pink: ['#EC4899', '#F472B6', '#F9A8D4', '#FBCFE8', '#FCE7F3'],
    sky: ['#0EA5E9', '#38BDF8', '#7DD3FC', '#BAE6FD', '#E0F2FE'],
    indigo: ['#6366F1', '#818CF8', '#A5B4FC', '#C7D2FE', '#E0E7FF'],
    green: ['#22C55E', '#4ADE80', '#86EFAC', '#BBF7D0', '#DCFCE7'],
  };
  return colors[colorTheme];
}
