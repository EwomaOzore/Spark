import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';

import { Button, Screen, Text } from '@/components';
import { profiles } from '@/data/profiles';
import { colors, radius, shadows, spacing } from '@/theme';

const HIGHLIGHTS = [
  { icon: 'sparkles-outline' as const, label: 'Curated profiles near you' },
  { icon: 'hand-left-outline' as const, label: 'Swipe to like or pass' },
  { icon: 'chatbubbles-outline' as const, label: 'Match and start chatting' },
];

const PREVIEW = profiles.slice(0, 3);

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <Screen ambient="welcome">
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        bounces
      >
      <Animated.View entering={FadeInUp.delay(100).duration(500)} style={styles.previewStack}>
        {PREVIEW.map((profile, i) => (
          <View
            key={profile.id}
            style={[
              styles.previewCard,
              i === 0 && styles.previewFront,
              i === 1 && styles.previewMid,
              i === 2 && styles.previewBack,
            ]}
          >
            <Image
              source={{ uri: profile.photos[0] }}
              style={styles.previewImage}
              contentFit="cover"
              transition={200}
            />
            {i === 0 && (
              <View style={styles.previewBadge}>
                <Ionicons name="heart" size={14} color={colors.accent} />
              </View>
            )}
          </View>
        ))}
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.hero}>
        <Text variant="overline">Dating, simplified</Text>
        <Text variant="display" style={styles.title}>
          Find your{'\n'}
          <Text variant="display" color={colors.accent}>
            spark
          </Text>
          .
        </Text>
        <Text variant="body" color={colors.textSecondary} style={styles.subtitle}>
          A calmer way to meet people. Swipe, match, and chat when it clicks.
        </Text>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(320).duration(500)} style={styles.highlights}>
        {HIGHLIGHTS.map(({ icon, label }) => (
          <View key={label} style={styles.highlightCard}>
            <View style={styles.highlightIcon}>
              <Ionicons name={icon} size={18} color={colors.accent} />
            </View>
            <Text variant="bodyStrong">{label}</Text>
          </View>
        ))}
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(440).duration(500)} style={styles.cta}>
        <Button
          label="Start discovering"
          leading={<Ionicons name="flame" size={20} color={colors.textInverse} />}
          onPress={() => router.push('/swipe')}
        />
        <Text variant="caption" center color={colors.textMuted} style={styles.disclaimer}>
          By continuing you agree to our Terms & Privacy Policy.
        </Text>
      </Animated.View>
      </ScrollView>
    </Screen>
  );
}

const CARD_W = 112;
const CARD_H = 148;

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  previewStack: {
    height: CARD_H + 36,
    width: CARD_W + 48,
    alignSelf: 'center',
    marginBottom: spacing.xl,
    paddingTop: spacing.md,
    overflow: 'visible',
  },
  previewCard: {
    position: 'absolute',
    width: CARD_W,
    height: CARD_H,
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.surface,
    backgroundColor: colors.surfaceMuted,
  },
  previewFront: {
    left: 24,
    top: 0,
    zIndex: 3,
    transform: [{ rotate: '-4deg' }],
    ...shadows.card,
  },
  previewMid: {
    left: 0,
    top: 10,
    zIndex: 2,
    opacity: 0.85,
    transform: [{ rotate: '6deg' }, { scale: 0.94 }],
  },
  previewBack: {
    left: 48,
    top: 16,
    zIndex: 1,
    opacity: 0.6,
    transform: [{ rotate: '-8deg' }, { scale: 0.88 }],
  },
  previewImage: { width: '100%', height: '100%' },
  previewBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.floating,
  },
  hero: { gap: spacing.md, alignItems: 'center' },
  title: { textAlign: 'center', marginTop: spacing.xs },
  subtitle: { textAlign: 'center', marginTop: spacing.sm, maxWidth: 320 },
  highlights: { marginTop: spacing.lg, gap: spacing.sm, alignSelf: 'stretch' },
  highlightCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  highlightIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cta: { marginTop: spacing.xl, gap: spacing.md, alignSelf: 'stretch' },
  disclaimer: { marginTop: spacing.xs },
});
