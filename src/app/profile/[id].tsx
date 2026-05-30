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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { Button, Header, Tag, Text } from '@/components';
import { getProfileById } from '@/data/profiles';
import { MatchOverlay } from '@/features/swipe';
import { useMatches } from '@/store/matches-context';
import { colors, fonts, layout, radius, shadows, spacing } from '@/theme';

const GALLERY_HEIGHT = 460;

interface ChatMessage {
  id: string;
  text: string;
  sentAt: number;
}

function formatSentTime(timestamp: number): string {
  return new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(timestamp));
}

export default function ProfileDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const profile = useMemo(() => getProfileById(id), [id]);

  const { matchedIds, likedIds, like, pass } = useMatches();
  const galleryRef = useRef<ScrollView>(null);
  const { width } = useWindowDimensions();
  const galleryWidth = Math.min(width, layout.maxContentWidth);
  const insets = useSafeAreaInsets();

  const [photoIndex, setPhotoIndex] = useState(0);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [matchCelebration, setMatchCelebration] = useState(false);

  if (!profile) {
    return <MissingProfile onBack={() => router.back()} />;
  }

  const isMatched = matchedIds.includes(profile.id);
  const isLiked = likedIds.includes(profile.id);

  const handleLike = () => {
    if (isLiked) {
      return;
    }
    const matched = like(profile);
    if (matched) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(
        () => {},
      );
      setMatchCelebration(true);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    }
  };

  const handlePass = () => {
    if (!isLiked) {
      pass(profile);
    }
    router.back();
  };

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-${prev.length}`, text: trimmed, sentAt: Date.now() },
    ]);
    setDraft('');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  };

  const onGalleryScroll = (offsetX: number) => {
    const next = Math.round(offsetX / galleryWidth);
    if (next !== photoIndex) setPhotoIndex(next);
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + spacing.md },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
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
              colors={['rgba(0,0,0,0.45)', 'transparent']}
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
              <Header
                onBack={() => router.back()}
                backIcon="chevron-back"
                transparent
              />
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

            {messages.length > 0 && (
              <Section title="Messages">
                <View style={styles.thread}>
                  {messages.map((message) => (
                    <Animated.View
                      key={message.id}
                      entering={FadeInDown.duration(280)}
                      style={styles.sentBubbleWrap}
                    >
                      <View style={styles.sentBubble}>
                        <Text variant="body" color={colors.textInverse}>
                          {message.text}
                        </Text>
                      </View>
                      <Text variant="caption" color={colors.textMuted} style={styles.sentMeta}>
                        Sent • {formatSentTime(message.sentAt)}
                      </Text>
                    </Animated.View>
                  ))}
                </View>
              </Section>
            )}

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
              ) : isLiked ? (
                <View style={styles.likeSentFooter}>
                  <View style={styles.likeSentBanner}>
                    <Ionicons name="heart-outline" size={20} color={colors.accent} />
                    <View style={styles.flex}>
                      <Text variant="bodyStrong">Like sent</Text>
                      <Text variant="caption" color={colors.textSecondary}>
                        If {profile.name} likes you back, they will appear under Your
                        Matches.
                      </Text>
                    </View>
                  </View>
                  <Button
                    label="Back to Discover"
                    variant="secondary"
                    onPress={() => router.back()}
                  />
                </View>
              ) : (
                <View style={styles.decisionRow}>
                  <Button
                    label="Pass"
                    variant="secondary"
                    onPress={handlePass}
                    style={styles.flex}
                  />
                  <Button
                    label="Like"
                    leading={
                      <Ionicons name="heart" size={18} color={colors.textInverse} />
                    }
                    onPress={handleLike}
                    style={styles.flex}
                  />
                </View>
              )}
            </View>
          </Animated.View>
      </ScrollView>

      <MatchOverlay
        profile={matchCelebration ? profile : null}
        onClose={() => setMatchCelebration(false)}
        onSendMessage={() => setMatchCelebration(false)}
      />
    </KeyboardAvoidingView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.sectionCard}>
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
  screen: { flex: 1, backgroundColor: colors.surface },
  scroll: { flex: 1, backgroundColor: colors.surface },
  scrollContent: { flexGrow: 1 },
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
    backgroundColor: colors.glassBorder,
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
    flex: 1,
    backgroundColor: colors.surface,
    marginTop: -spacing.xxl,
    borderTopLeftRadius: radius.xxl,
    borderTopRightRadius: radius.xxl,
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.xxl,
    gap: spacing.lg,
    maxWidth: layout.maxContentWidth,
    width: '100%',
    alignSelf: 'center',
    overflow: 'hidden',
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
  sectionCard: {
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  thread: { gap: spacing.md },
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
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  decisionRow: {
    flexDirection: 'row',
    gap: spacing.md,
    maxWidth: layout.maxContentWidth,
    width: '100%',
    alignSelf: 'center',
  },
  likeSentFooter: {
    gap: spacing.md,
    maxWidth: layout.maxContentWidth,
    width: '100%',
    alignSelf: 'center',
  },
  likeSentBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: colors.border,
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
    fontFamily: fonts.regular,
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
