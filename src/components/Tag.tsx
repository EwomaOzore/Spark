import { StyleSheet, View, type ViewStyle } from 'react-native';

import { colors, radius, spacing } from '@/theme';

import { Text } from './Text';

interface TagProps {
  label: string;
  emphasis?: 'soft' | 'accent' | 'glass';
  style?: ViewStyle;
}

export function Tag({ label, emphasis = 'soft', style }: TagProps) {
  return (
    <View
      style={[
        styles.tag,
        emphasis === 'soft' && styles.soft,
        emphasis === 'accent' && styles.accent,
        emphasis === 'glass' && styles.glass,
        style,
      ]}
    >
      <Text
        variant="caption"
        color={
          emphasis === 'glass'
            ? colors.textInverse
            : emphasis === 'accent'
              ? colors.accent
              : colors.textSecondary
        }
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
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  soft: { backgroundColor: colors.surfaceMuted, borderColor: colors.border },
  accent: {
    backgroundColor: colors.surface,
    borderColor: colors.accent,
  },
  glass: {
    backgroundColor: colors.glass,
    borderColor: colors.glassBorder,
  },
  label: { fontWeight: '600' },
});
