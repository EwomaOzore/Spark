/**
 * Spark color palette.
 *
 * The brief asks for a strict, minimalist system: a white surface, a range of
 * greys, black for text, and a single red accent. Everything below is derived
 * from those four families so the UI stays consistent across every screen.
 */
export const palette = {
  white: '#FFFFFF',
  black: '#0B0B0F',

  // Neutral grey ramp (light -> dark).
  grey50: '#F7F7F8',
  grey100: '#F1F1F3',
  grey200: '#E5E5EA',
  grey300: '#D4D4DA',
  grey400: '#A8A8B0',
  grey500: '#787880',
  grey600: '#52525B',
  grey700: '#3A3A41',

  // Red accent family.
  red: '#FF335C',
  redDark: '#E11D48',
  redSoft: '#FFE4EB',
} as const;

/**
 * Semantic tokens. Components should consume these names (e.g. `colors.accent`)
 * rather than raw palette values so the meaning of a color is always clear.
 */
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
  accentSoft: palette.redSoft,

  // Swipe affordances: "like" leans on the red accent, "nope" on neutral ink,
  // keeping us within the four-color brief.
  like: palette.red,
  nope: palette.grey700,

  overlay: 'rgba(11, 11, 15, 0.55)',
  scrim: 'rgba(11, 11, 15, 0.04)',
} as const;

export type ColorToken = keyof typeof colors;
