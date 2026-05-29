import { StyleSheet, View, type ViewStyle } from 'react-native';

import { colors, radius, spacing } from '@/theme';

import { Text } from './Text';

interface TagProps {
  label: string;
  /** Filled red accent style vs. neutral outline. */
  emphasis?: 'soft' | 'accent';
  style?: ViewStyle;
}

/** Small pill used for interests / tags. */
export function Tag({ label, emphasis = 'soft', style }: TagProps) {
  const accent = emphasis === 'accent';
  return (
    <View
      style={[
        styles.tag,
        accent ? styles.accent : styles.soft,
        style,
      ]}
    >
      <Text
        variant="caption"
        color={accent ? colors.accent : colors.textSecondary}
        style={styles.label}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  soft: { backgroundColor: colors.surfaceMuted, borderColor: colors.border },
  accent: { backgroundColor: colors.accentSoft, borderColor: colors.accentSoft },
  label: { fontWeight: '600' },
});
