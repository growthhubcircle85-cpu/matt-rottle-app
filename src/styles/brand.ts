export const colors = {
  primary: '#D97706',
  primaryLight: '#F59E0B',
  primaryDark: '#B45309',
  secondary: '#047857',
  secondaryLight: '#10B981',
  accent: '#7C3AED',
  background: '#FFFBF5',
  surface: '#FFFFFF',
  surfaceAlt: '#FEF3C7',
  text: '#1C1917',
  textSecondary: '#78716C',
  success: '#059669',
  error: '#DC2626',
  warning: '#D97706',
  hearts: '#EF4444',
  xp: '#F59E0B',
} as const;

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
  glow: '0 0 20px rgba(217, 119, 6, 0.3)',
} as const;

export const borderRadius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  full: '9999px',
} as const;

export const fonts = {
  heading: "'Inter', 'Segoe UI', system-ui, sans-serif",
  body: "'Inter', 'Segoe UI', system-ui, sans-serif",
  mono: "'JetBrains Mono', 'Fira Code', monospace",
} as const;

export type Colors = typeof colors;
export type Shadows = typeof shadows;
export type BorderRadius = typeof borderRadius;
export type Fonts = typeof fonts;
