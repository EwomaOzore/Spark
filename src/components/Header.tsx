import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/theme';

import { Text } from './Text';

type IconName = keyof typeof Ionicons.glyphMap;

interface HeaderProps {
  title?: string;
  onBack?: () => void;
  backIcon?: IconName;
  /** Optional right-hand action. */
  rightIcon?: IconName;
  onRightPress?: () => void;
  rightBadge?: number;
  rightAccessibilityLabel?: string;
}

/** Lightweight, consistent top bar with optional back and action buttons. */
export function Header({
  title,
  onBack,
  backIcon = 'chevron-back',
  rightIcon,
  onRightPress,
  rightBadge,
  rightAccessibilityLabel,
}: HeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.side}>
        {onBack && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={onBack}
            hitSlop={12}
            style={styles.iconButton}
          >
            <Ionicons name={backIcon} size={24} color={colors.text} />
          </Pressable>
        )}
      </View>

      {title ? (
        <Text variant="heading" numberOfLines={1} style={styles.title}>
          {title}
        </Text>
      ) : (
        <View style={styles.title} />
      )}

      <View style={[styles.side, styles.right]}>
        {rightIcon && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={rightAccessibilityLabel ?? 'Action'}
            onPress={onRightPress}
            hitSlop={12}
            style={styles.iconButton}
          >
            <Ionicons name={rightIcon} size={24} color={colors.text} />
            {rightBadge != null && rightBadge > 0 && (
              <View style={styles.badge}>
                <Text variant="caption" color={colors.textInverse} style={styles.badgeText}>
                  {rightBadge > 9 ? '9+' : rightBadge}
                </Text>
              </View>
            )}
          </Pressable>
        )}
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
  },
  side: { width: SIDE, height: SIDE, justifyContent: 'center' },
  right: { alignItems: 'flex-end' },
  iconButton: {
    width: SIDE,
    height: SIDE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { flex: 1, textAlign: 'center' },
  badge: {
    position: 'absolute',
    top: 4,
    right: 2,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { fontSize: 10, fontWeight: '700', lineHeight: 14 },
});
