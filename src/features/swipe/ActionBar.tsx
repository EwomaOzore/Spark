import { StyleSheet, View } from 'react-native';

import { IconButton } from '@/components';
import { colors, radius, shadows, spacing } from '@/theme';

interface ActionBarProps {
  onPass: () => void;
  onLike: () => void;
  onRewind: () => void;
  onDetails: () => void;
  canRewind: boolean;
  disabled?: boolean;
}

export function ActionBar({
  onPass,
  onLike,
  onRewind,
  onDetails,
  canRewind,
  disabled = false,
}: ActionBarProps) {
  return (
    <View style={styles.dock}>
      <View style={styles.row}>
        <IconButton
          icon="arrow-undo"
          accessibilityLabel="Undo last swipe"
          onPress={onRewind}
          disabled={!canRewind || disabled}
          size={50}
          color={colors.textSecondary}
        />
        <IconButton
          icon="close"
          accessibilityLabel="Pass on this profile"
          onPress={onPass}
          disabled={disabled}
          size={64}
          color={colors.nope}
          borderColor={colors.borderStrong}
        />
        <IconButton
          icon="heart"
          accessibilityLabel="Like this profile"
          onPress={onLike}
          disabled={disabled}
          size={72}
          color={colors.textInverse}
          gradient
        />
        <IconButton
          icon="information-circle"
          accessibilityLabel="View profile details"
          onPress={onDetails}
          disabled={disabled}
          size={50}
          color={colors.textSecondary}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  dock: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.xxl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.dock,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
  },
});
