import { Platform, TextStyle } from 'react-native';

import { colors, palette } from './colors';

/** 4pt spacing scale used for padding, margins and gaps. */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

/** Corner radii. Cards use `xl`, pills/buttons use `pill`. */
export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 28,
  pill: 999,
} as const;

const systemFont = Platform.select({ ios: 'System', default: 'sans-serif' });

/**
 * Typography presets. Each preset is a ready-to-spread `TextStyle` so screens
 * never reinvent font sizes or weights.
 */
export const typography = {
  display: {
    fontFamily: systemFont,
    fontSize: 40,
    lineHeight: 46,
    fontWeight: '800',
    letterSpacing: -0.5,
    color: colors.text,
  },
  title: {
    fontFamily: systemFont,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700',
    letterSpacing: -0.3,
    color: colors.text,
  },
  heading: {
    fontFamily: systemFont,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    color: colors.text,
  },
  body: {
    fontFamily: systemFont,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400',
    color: colors.text,
  },
  bodyStrong: {
    fontFamily: systemFont,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
    color: colors.text,
  },
  caption: {
    fontFamily: systemFont,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  overline: {
    fontFamily: systemFont,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.textMuted,
  },
} satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;

/** Soft, neutral shadows. Kept subtle to stay minimalist. */
export const shadows = {
  card: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
  floating: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 6,
  },
} as const;

export const layout = {
  /** Tablets/large phones: cap content so it never stretches awkwardly. */
  maxContentWidth: 520,
  screenPadding: spacing.xl,
} as const;

export const theme = {
  colors,
  palette,
  spacing,
  radius,
  typography,
  shadows,
  layout,
} as const;

export { colors, palette } from './colors';
export type { ColorToken } from './colors';
