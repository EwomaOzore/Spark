import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeInDown,
  ZoomIn,
} from 'react-native-reanimated';

import { Button, Text } from '@/components';
import { colors, gradients, radius, shadows, spacing } from '@/theme';
import type { Profile } from '@/types/profile';

interface MatchOverlayProps {
  profile: Profile | null;
  onClose: () => void;
  onSendMessage: (profile: Profile) => void;
}

export function MatchOverlay({ profile, onClose, onSendMessage }: MatchOverlayProps) {
  return (
    <Modal
      visible={Boolean(profile)}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      {profile && (
        <LinearGradient
          colors={[...gradients.matchBackdrop]}
          style={styles.backdrop}
        >
          <Animated.View entering={ZoomIn.duration(320)} style={styles.heartRing}>
            <View style={styles.heart}>
              <Ionicons name="heart" size={44} color={colors.accent} />
            </View>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(80)}>
            <Text variant="display" color={colors.textInverse} center style={styles.title}>
              It&apos;s a Match!
            </Text>
            <Text variant="body" color={colors.textInverse} center style={styles.subtitle}>
              You and {profile.name} liked each other.
            </Text>
          </Animated.View>

          <Animated.View entering={ZoomIn.delay(140).duration(360)} style={styles.avatarWrap}>
            <Image
              source={{ uri: profile.photos[0] }}
              style={styles.avatar}
              contentFit="cover"
              transition={200}
            />
            <View style={styles.avatarRing} />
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
            <View style={styles.closeBtn}>
              <Ionicons name="close" size={22} color={colors.textInverse} />
            </View>
          </Pressable>
        </LinearGradient>
      )}
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.xl,
  },
  heartRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.floating,
  },
  title: { color: colors.textInverse },
  subtitle: { marginTop: spacing.sm },
  avatarWrap: {
    width: 172,
    height: 172,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 4,
    borderColor: colors.surface,
  },
  avatarRing: {
    position: 'absolute',
    width: 172,
    height: 172,
    borderRadius: 86,
    borderWidth: 2,
    borderColor: colors.accent,
    opacity: 0.6,
  },
  actions: { alignSelf: 'stretch', gap: spacing.sm, maxWidth: 420, width: '100%' },
  close: { position: 'absolute', top: spacing.xxxl, right: spacing.xl },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.glass,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
