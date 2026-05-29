import { StyleSheet, View } from 'react-native';

import { IconButton } from '@/components';
import { colors, spacing } from '@/theme';

interface ActionBarProps {
  onPass: () => void;
  onLike: () => void;
  onRewind: () => void;
  onDetails: () => void;
  canRewind: boolean;
  disabled?: boolean;
}

/** The row of circular controls beneath the deck (rewind / nope / like / info). */
export function ActionBar({
  onPass,
  onLike,
  onRewind,
  onDetails,
  canRewind,
  disabled = false,
}: ActionBarProps) {
  return (
    <View style={styles.row}>
      <IconButton
        icon="arrow-undo"
        accessibilityLabel="Undo last swipe"
        onPress={onRewind}
        disabled={!canRewind || disabled}
        size={52}
        color={colors.textSecondary}
      />
      <IconButton
        icon="close"
        accessibilityLabel="Pass on this profile"
        onPress={onPass}
        disabled={disabled}
        size={68}
        color={colors.nope}
        borderColor={colors.border}
      />
      <IconButton
        icon="heart"
        accessibilityLabel="Like this profile"
        onPress={onLike}
        disabled={disabled}
        size={68}
        color={colors.textInverse}
        backgroundColor={colors.accent}
        borderColor={colors.accent}
      />
      <IconButton
        icon="information"
        accessibilityLabel="View profile details"
        onPress={onDetails}
        disabled={disabled}
        size={52}
        color={colors.textSecondary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.lg,
  },
});
