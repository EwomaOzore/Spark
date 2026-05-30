import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, radius, shadows, spacing } from '@/theme';

import { Text } from './Text';

type IconName = keyof typeof Ionicons.glyphMap;

interface HeaderProps {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  backIcon?: IconName;
  rightIcon?: IconName;
  onRightPress?: () => void;
  rightBadge?: number;
  rightAccessibilityLabel?: string;
  transparent?: boolean;
}

export function Header({
  title,
  subtitle,
  onBack,
  backIcon = 'chevron-back',
  rightIcon,
  onRightPress,
  rightBadge,
  rightAccessibilityLabel,
  transparent = false,
}: HeaderProps) {
  const iconColor = transparent ? colors.textInverse : colors.text;
  const titleColor = transparent ? colors.textInverse : colors.text;

  return (
    <View style={styles.header}>
      <View style={styles.side}>
        {onBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={onBack}
            hitSlop={12}
            style={[styles.iconButton, transparent && styles.iconButtonGlass]}
          >
            <Ionicons name={backIcon} size={22} color={iconColor} />
          </Pressable>
        ) : null}
      </View>

      <View style={styles.center}>
        {title ? (
          <Text variant="heading" numberOfLines={1} color={titleColor} style={styles.title}>
            {title}
          </Text>
        ) : null}
        {subtitle ? (
          <Text variant="caption" color={transparent ? colors.textInverse : colors.textMuted}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      <View style={[styles.side, styles.right]}>
        {rightIcon ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={rightAccessibilityLabel ?? 'Action'}
            onPress={onRightPress}
            hitSlop={12}
            style={[styles.iconButton, transparent && styles.iconButtonGlass]}
          >
            <Ionicons name={rightIcon} size={22} color={iconColor} />
            {rightBadge != null && rightBadge > 0 ? (
              <View style={styles.badge}>
                <Text variant="caption" color={colors.textInverse} style={styles.badgeText}>
                  {rightBadge > 9 ? '9+' : rightBadge}
                </Text>
              </View>
            ) : null}
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const SIDE = 44;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    minHeight: SIDE + spacing.sm,
  },
  side: { width: SIDE, height: SIDE, justifyContent: 'center' },
  right: { alignItems: 'flex-end' },
  center: { flex: 1, alignItems: 'center', gap: 2 },
  iconButton: {
    width: SIDE,
    height: SIDE,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.floating,
  },
  iconButtonGlass: {
    backgroundColor: colors.glass,
    borderColor: colors.glassBorder,
  },
  title: { textAlign: 'center' },
  badge: {
    position: 'absolute',
    top: 2,
    right: 0,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.surface,
  },
  badgeText: { fontSize: 10, fontWeight: '700', lineHeight: 14 },
});
