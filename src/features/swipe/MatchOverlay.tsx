import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Modal, Pressable, StyleSheet } from 'react-native';
import Animated, {
  FadeIn,
  FadeInDown,
  ZoomIn,
} from 'react-native-reanimated';

import { Button, Text } from '@/components';
import { colors, radius, shadows, spacing } from '@/theme';
import type { Profile } from '@/types/profile';

interface MatchOverlayProps {
  profile: Profile | null;
  onClose: () => void;
  onSendMessage: (profile: Profile) => void;
}

/** Celebratory full-screen confirmation shown when a like is mutual. */
export function MatchOverlay({ profile, onClose, onSendMessage }: MatchOverlayProps) {
  return (
    <Modal
      visible={Boolean(profile)}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      {profile && (
        <Animated.View entering={FadeIn.duration(220)} style={styles.backdrop}>
          <Animated.View entering={ZoomIn.duration(320)} style={styles.heart}>
            <Ionicons name="heart" size={44} color={colors.accent} />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(80)}>
            <Text variant="display" color={colors.textInverse} center>
              It&apos;s a Match!
            </Text>
            <Text variant="body" color={colors.textInverse} center style={styles.subtitle}>
              You and {profile.name} liked each other.
            </Text>
          </Animated.View>

          <Animated.View entering={ZoomIn.delay(140).duration(360)}>
            <Image
              source={{ uri: profile.photos[0] }}
              style={styles.avatar}
              contentFit="cover"
              transition={200}
            />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(220)} style={styles.actions}>
            <Button
              label={`Message ${profile.name}`}
              leading={<Ionicons name="chatbubble" size={18} color={colors.textInverse} />}
              onPress={() => onSendMessage(profile)}
            />
            <Button label="Keep swiping" variant="ghost" onPress={onClose} />
          </Animated.View>

          <Pressable
            accessibilityLabel="Close match dialog"
            accessibilityRole="button"
            onPress={onClose}
            style={styles.close}
            hitSlop={12}
          >
            <Ionicons name="close" size={26} color={colors.textInverse} />
          </Pressable>
        </Animated.View>
      )}
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.xl,
  },
  heart: {
    width: 88,
    height: 88,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.floating,
  },
  subtitle: { marginTop: spacing.sm, opacity: 0.9 },
  avatar: {
    width: 160,
    height: 160,
    borderRadius: radius.pill,
    borderWidth: 4,
    borderColor: colors.surface,
  },
  actions: { alignSelf: 'stretch', gap: spacing.sm, maxWidth: 420, width: '100%' },
  close: { position: 'absolute', top: spacing.xxxl, right: spacing.xl },
});
