export const palette = {
  white: '#FFFFFF',
  black: '#000000',

  grey50: '#F7F7F7',
  grey100: '#EEEEEE',
  grey200: '#DDDDDD',
  grey300: '#CCCCCC',
  grey400: '#999999',
  grey500: '#777777',
  grey600: '#555555',
  grey700: '#333333',

  red: '#FF335C',
  redDark: '#E11D48',
} as const;

export const colors = {
  background: palette.white,
  surface: palette.white,
  surfaceMuted: palette.grey50,
  surfaceElevated: palette.white,

  border: palette.grey200,
  borderStrong: palette.grey300,

  text: palette.black,
  textSecondary: palette.grey600,
  textMuted: palette.grey500,
  textInverse: palette.white,

  accent: palette.red,
  accentPressed: palette.redDark,
  accentSoft: palette.grey100,

  like: palette.red,
  nope: palette.grey700,

  overlay: 'rgba(0, 0, 0, 0.6)',
  scrim: 'rgba(0, 0, 0, 0.04)',

  glass: 'rgba(255, 255, 255, 0.14)',
  glassBorder: 'rgba(255, 255, 255, 0.28)',
  glassDark: 'rgba(0, 0, 0, 0.45)',

  accentGlow: 'rgba(255, 51, 92, 0.14)',
} as const;

export const gradients = {
  accent: [palette.red, palette.redDark] as const,
  surface: [palette.white, palette.grey50] as const,
  cardOverlay: ['transparent', 'rgba(0,0,0,0.06)', 'rgba(0,0,0,0.85)'] as const,
  matchBackdrop: ['rgba(0,0,0,0.78)', 'rgba(255,51,92,0.32)', 'rgba(0,0,0,0.88)'] as const,
} as const;

export type ColorToken = keyof typeof colors;
