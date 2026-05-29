import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useMemo, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { Button, Header, Tag, Text } from '@/components';
import { getProfileById } from '@/data/profiles';
import { useMatches } from '@/store/matches-context';
import { colors, layout, radius, shadows, spacing } from '@/theme';

const GALLERY_HEIGHT = 460;

export default function ProfileDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const profile = useMemo(() => getProfileById(id), [id]);

  const { matchedIds, likedIds, like } = useMatches();
  const galleryRef = useRef<ScrollView>(null);
  const { width } = useWindowDimensions();
  const galleryWidth = Math.min(width, layout.maxContentWidth);

  const [photoIndex, setPhotoIndex] = useState(0);
  const [draft, setDraft] = useState('');
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  // Local mirror so liking from this screen reflects instantly.
  const [locallyMatched, setLocallyMatched] = useState(false);

  if (!profile) {
    return <MissingProfile onBack={() => router.back()} />;
  }

  const isMatched = matchedIds.includes(profile.id) || locallyMatched;
  const isLiked = likedIds.includes(profile.id) || locallyMatched;

  const handleLike = () => {
    const matched = like(profile);
    if (matched) {
      setLocallyMatched(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(
        () => {},
      );
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    }
  };

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setSentMessage(trimmed);
    setDraft('');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  };

  const onGalleryScroll = (offsetX: number) => {
    const next = Math.round(offsetX / galleryWidth);
    if (next !== photoIndex) setPhotoIndex(next);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.flex}>
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Photo gallery */}
          <View style={[styles.gallery, { height: GALLERY_HEIGHT }]}>
            <ScrollView
              ref={galleryRef}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={(e) =>
                onGalleryScroll(e.nativeEvent.contentOffset.x)
              }
            >
              {profile.photos.map((uri, i) => (
                <Image
                  key={uri}
                  source={{ uri }}
                  style={{ width: galleryWidth, height: GALLERY_HEIGHT }}
                  contentFit="cover"
                  transition={250}
                  accessibilityLabel={`${profile.name} photo ${i + 1}`}
                />
              ))}
            </ScrollView>

            <LinearGradient
              colors={['rgba(11,11,15,0.45)', 'transparent']}
              style={styles.galleryTopGradient}
              pointerEvents="none"
            />

            {profile.photos.length > 1 && (
              <View style={styles.dots}>
                {profile.photos.map((uri, i) => (
                  <View
                    key={uri}
                    style={[styles.dot, i === photoIndex && styles.dotActive]}
                  />
                ))}
              </View>
            )}

            <View style={styles.galleryHeader}>
              <Header onBack={() => router.back()} backIcon="chevron-back" />
            </View>

            {isMatched && (
              <Animated.View entering={FadeIn} style={styles.matchPill}>
                <Ionicons name="heart" size={14} color={colors.textInverse} />
                <Text variant="caption" color={colors.textInverse} style={styles.matchPillText}>
                  Matched
                </Text>
              </Animated.View>
            )}
          </View>

          {/* Detail card */}
          <Animated.View entering={FadeInDown.duration(400)} style={styles.body}>
            {isMatched && (
              <View style={styles.matchBanner}>
                <View style={styles.matchBannerIcon}>
                  <Ionicons name="sparkles" size={18} color={colors.accent} />
                </View>
                <View style={styles.flex}>
                  <Text variant="bodyStrong">It&apos;s a match!</Text>
                  <Text variant="caption">
                    You and {profile.name} liked each other. Send a message below.
                  </Text>
                </View>
              </View>
            )}

            <View style={styles.nameRow}>
              <Text variant="title">{profile.name}</Text>
              <Text variant="title" color={colors.textSecondary} style={styles.age}>
                {profile.age}
              </Text>
              {isLiked && (
                <View style={styles.likeIndicator}>
                  <Ionicons name="heart" size={16} color={colors.accent} />
                </View>
              )}
            </View>

            <View style={styles.metaRow}>
              <Ionicons name="briefcase-outline" size={16} color={colors.textSecondary} />
              <Text variant="body" color={colors.textSecondary}>
                {profile.occupation}
              </Text>
              <Text color={colors.textMuted}>•</Text>
              <Ionicons name="location-outline" size={16} color={colors.textSecondary} />
              <Text variant="body" color={colors.textSecondary}>
                {profile.distance}
              </Text>
            </View>

            <Section title="About">
              <Text variant="body" color={colors.textSecondary}>
                {profile.bio}
              </Text>
            </Section>

            <Section title="Interests">
              <View style={styles.tags}>
                {profile.interests.map((interest) => (
                  <Tag key={interest} label={interest} />
                ))}
              </View>
            </Section>

            {sentMessage && (
              <Animated.View entering={FadeInDown} style={styles.sentBubbleWrap}>
                <View style={styles.sentBubble}>
                  <Text variant="body" color={colors.textInverse}>
                    {sentMessage}
                  </Text>
                </View>
                <Text variant="caption" color={colors.textMuted} style={styles.sentMeta}>
                  Delivered • just now
                </Text>
              </Animated.View>
            )}
          </Animated.View>
        </ScrollView>

        {/* Bottom action area */}
        <View style={styles.footer}>
          {isMatched ? (
            <View style={styles.composer}>
              <TextInput
                value={draft}
                onChangeText={setDraft}
                placeholder={`Message ${profile.name}…`}
                placeholderTextColor={colors.textMuted}
                style={styles.input}
                multiline
                accessibilityLabel="Message input"
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Send message"
                onPress={handleSend}
                disabled={!draft.trim()}
                style={[styles.sendButton, !draft.trim() && styles.sendDisabled]}
              >
                <Ionicons name="send" size={20} color={colors.textInverse} />
              </Pressable>
            </View>
          ) : (
            <View style={styles.decisionRow}>
              <Button
                label="Pass"
                variant="secondary"
                onPress={() => router.back()}
                style={styles.flex}
              />
              <Button
                label="Like"
                leading={<Ionicons name="heart" size={18} color={colors.textInverse} />}
                onPress={handleLike}
                style={styles.flex}
              />
            </View>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text variant="overline">{title}</Text>
      {children}
    </View>
  );
}

function MissingProfile({ onBack }: { onBack: () => void }) {
  return (
    <View style={styles.missing}>
      <Ionicons name="alert-circle-outline" size={48} color={colors.textMuted} />
      <Text variant="heading" center>
        Profile not found
      </Text>
      <Text variant="body" color={colors.textSecondary} center>
        This profile may have been removed.
      </Text>
      <Button label="Go back" variant="secondary" fullWidth={false} onPress={onBack} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: { paddingBottom: spacing.xxxl },
  gallery: { backgroundColor: colors.surfaceMuted },
  galleryTopGradient: { position: 'absolute', top: 0, left: 0, right: 0, height: 120 },
  galleryHeader: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? spacing.xxxl : spacing.lg,
    left: spacing.sm,
    right: spacing.sm,
  },
  dots: {
    position: 'absolute',
    bottom: spacing.lg,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.45)',
  },
  dotActive: { backgroundColor: colors.textInverse, width: 22 },
  matchPill: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? spacing.xxxl : spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    ...shadows.floating,
  },
  matchPillText: { fontWeight: '700' },
  body: {
    backgroundColor: colors.surface,
    marginTop: -spacing.xl,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.xl,
    gap: spacing.lg,
    maxWidth: layout.maxContentWidth,
    width: '100%',
    alignSelf: 'center',
  },
  matchBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.accentSoft,
    padding: spacing.md,
    borderRadius: radius.lg,
  },
  matchBannerIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  age: { fontWeight: '400' },
  likeIndicator: {
    marginLeft: 'auto',
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, flexWrap: 'wrap' },
  section: { gap: spacing.sm },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  sentBubbleWrap: { alignItems: 'flex-end', gap: spacing.xs },
  sentBubble: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    borderBottomRightRadius: radius.sm,
    maxWidth: '85%',
  },
  sentMeta: { marginRight: spacing.xs },
  footer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.md,
    paddingBottom: Platform.OS === 'ios' ? spacing.xxl : spacing.lg,
  },
  decisionRow: {
    flexDirection: 'row',
    gap: spacing.md,
    maxWidth: layout.maxContentWidth,
    width: '100%',
    alignSelf: 'center',
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    maxWidth: layout.maxContentWidth,
    width: '100%',
    alignSelf: 'center',
  },
  input: {
    flex: 1,
    minHeight: 48,
    maxHeight: 120,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    fontSize: 16,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendDisabled: { opacity: 0.4 },
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.xl,
  },
});
