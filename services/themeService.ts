import { NarrativeTone } from '../types';

export type Theme = 'dark' | 'light';

interface ToneColors {
  '--highlight-color': string;
  '--primary-color': string;
}

const toneColorPalettes: Record<NarrativeTone, Partial<ToneColors>> = {
  [NarrativeTone.Standard]: { '--highlight-color': '#818cf8', '--primary-color': '#6366f1' },
  [NarrativeTone.Poetic]: { '--highlight-color': '#c084fc', '--primary-color': '#a855f7' },
  [NarrativeTone.Somber]: { '--highlight-color': '#71717a', '--primary-color': '#52525b' },
  [NarrativeTone.Epic]: { '--highlight-color': '#f59e0b', '--primary-color': '#d97706' },
  [NarrativeTone.Mythological]: { '--highlight-color': '#a3e635', '--primary-color': '#84cc16' },
  [NarrativeTone.Cinematic]: { '--highlight-color': '#22d3ee', '--primary-color': '#06b6d4' },
  [NarrativeTone.Journalistic]: { '--highlight-color': '#9ca3af', '--primary-color': '#6b7280' },
  [NarrativeTone.Intimate]: { '--highlight-color': '#fb7185', '--primary-color': '#f43f5e' },
  [NarrativeTone.Satirical]: { '--highlight-color': '#facc15', '--primary-color': '#eab308' },
};


const baseThemes: Record<Theme, Record<string, string>> = {
  dark: { // Holographic
    '--bg-color': '#0B1220',
    '--surface-color': '#0f172a',
    '--border-color': '#1e293b',
    '--text-color': '#f1f5f9',
    '--text-secondary-color': '#94a3b8',
    '--font-family-body': "'Inter', sans-serif",
    '--font-family-display': "'Cinzel', serif",
    '--text-glow-enabled': '1',
  },
  light: { // Paper
    '--bg-color': '#FDFBF4',
    '--surface-color': '#F5F1E9',
    '--border-color': '#e0d9cd',
    '--text-color': '#3a322d',
    '--text-secondary-color': '#5e5149',
    '--font-family-body': "'Inter', sans-serif",
    '--font-family-display': "'Cinzel', serif",
    '--text-glow-enabled': '0',
  }
};

export const applyTheme = (theme: Theme, tone: NarrativeTone) => {
  const root = document.documentElement;
  const base = baseThemes[theme];
  const toneColors = toneColorPalettes[tone] || toneColorPalettes[NarrativeTone.Standard];

  Object.entries(base).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
  
  Object.entries(toneColors).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
  
  if (theme === 'light') {
      root.classList.remove('dark');
  } else {
      root.classList.add('dark');
  }
};
