import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { Button, Screen, Text } from '@/components';
import { colors, radius, shadows, spacing } from '@/theme';

const HIGHLIGHTS = [
  { icon: 'sparkles-outline', label: 'Curated profiles near you' },
  { icon: 'hand-left-outline', label: 'Swipe to like or pass' },
  { icon: 'chatbubbles-outline', label: 'Match and start chatting' },
] as const;

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <Screen centerContent>
      <Animated.View entering={FadeIn.duration(400)} style={styles.brandRow}>
        <View style={styles.logoMark}>
          <Ionicons name="heart" size={26} color={colors.textInverse} />
        </View>
        <Text variant="heading">spark</Text>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(120).duration(500)} style={styles.hero}>
        <Text variant="overline">Dating, simplified</Text>
        <Text variant="display" style={styles.title}>
          Find your{'\n'}spark.
        </Text>
        <Text variant="body" color={colors.textSecondary} style={styles.subtitle}>
          A calmer way to meet people. Swipe through thoughtfully curated profiles
          and connect with the ones who feel right.
        </Text>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(260).duration(500)} style={styles.highlights}>
        {HIGHLIGHTS.map(({ icon, label }) => (
          <View key={label} style={styles.highlightRow}>
            <View style={styles.highlightIcon}>
              <Ionicons name={icon} size={18} color={colors.accent} />
            </View>
            <Text variant="bodyStrong">{label}</Text>
          </View>
        ))}
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(380).duration(500)} style={styles.cta}>
        <Button
          label="Start discovering"
          leading={<Ionicons name="flame" size={20} color={colors.textInverse} />}
          onPress={() => router.push('/swipe')}
        />
        <Text variant="caption" center color={colors.textMuted} style={styles.disclaimer}>
          By continuing you agree to our Terms & Privacy Policy.
        </Text>
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xxxl,
  },
  logoMark: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.floating,
  },
  hero: { gap: spacing.md },
  title: { marginTop: spacing.xs },
  subtitle: { marginTop: spacing.sm },
  highlights: { marginTop: spacing.xxl, gap: spacing.lg },
  highlightRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  highlightIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cta: { marginTop: spacing.xxxl, gap: spacing.md },
  disclaimer: { marginTop: spacing.xs },
});
