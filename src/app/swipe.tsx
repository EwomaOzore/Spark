import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useCallback, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Header, Screen, Text } from '@/components';
import { profiles } from '@/data/profiles';
import {
  ActionBar,
  MatchOverlay,
  SwipeDeck,
  type SwipeDeckHandle,
} from '@/features/swipe';
import { useMatches } from '@/store/matches-context';
import { colors, radius, spacing } from '@/theme';
import type { Profile, SwipeDirection } from '@/types/profile';

const SWIPE_COOLDOWN_MS = 320;

export default function SwipeScreen() {
  const router = useRouter();
  const deckRef = useRef<SwipeDeckHandle>(null);
  const busyRef = useRef(false);
  const { like, pass, rewind, reset, matchedProfiles } = useMatches();

  const [index, setIndex] = useState(0);
  const [matchProfile, setMatchProfile] = useState<Profile | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  const isFinished = index >= profiles.length;
  const total = profiles.length;
  const currentProfile = profiles[index];

  const releaseBusy = useCallback(() => {
    busyRef.current = false;
    setIsBusy(false);
  }, []);

  const handleSwipe = useCallback(
    (profile: Profile, direction: SwipeDirection) => {
      if (busyRef.current) {
        return;
      }
      busyRef.current = true;
      setIsBusy(true);

      if (direction === 'right') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
        const isMatch = like(profile);
        if (isMatch) {
          Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Success,
          ).catch(() => {});
          setMatchProfile(profile);
        }
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        pass(profile);
      }

      setIndex((current) => current + 1);

      setTimeout(releaseBusy, SWIPE_COOLDOWN_MS);
    },
    [like, pass, releaseBusy],
  );

  const triggerSwipe = useCallback(
    (direction: SwipeDirection) => {
      if (busyRef.current || isFinished || !currentProfile) {
        return;
      }
      deckRef.current?.swipe(direction);
    },
    [isFinished, currentProfile],
  );

  const handleRewind = useCallback(() => {
    if (index === 0 || busyRef.current) {
      return;
    }
    busyRef.current = true;
    setIsBusy(true);
    rewind();
    setIndex((current) => current - 1);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setTimeout(releaseBusy, SWIPE_COOLDOWN_MS);
  }, [index, rewind, releaseBusy]);

  const handleRestart = useCallback(() => {
    reset();
    setIndex(0);
    setMatchProfile(null);
    busyRef.current = false;
    setIsBusy(false);
  }, [reset]);

  const openDetails = useCallback(
    (profile: Profile) => {
      if (busyRef.current) {
        return;
      }
      router.push(`/profile/${profile.id}`);
    },
    [router],
  );

  const handleSendMessage = useCallback(
    (profile: Profile) => {
      setMatchProfile(null);
      router.push(`/profile/${profile.id}`);
    },
    [router],
  );

  return (
    <Screen edges={['top', 'bottom']} ambient padded={false}>
      <View style={styles.inner}>
        <View style={styles.headerWrap}>
          <Header
            title="Discover"
            subtitle={isFinished ? 'All profiles seen' : `${index + 1} of ${total}`}
            onBack={() => router.back()}
            rightIcon="chatbubbles-outline"
            onRightPress={() => router.push('/matches')}
            rightBadge={matchedProfiles.length}
            rightAccessibilityLabel="View your matches"
          />
          {!isFinished && (
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${((index + 1) / total) * 100}%` },
                ]}
              />
            </View>
          )}
        </View>

        <View style={styles.deckFrame}>
          <View style={styles.deckArea}>
            {isFinished ? (
              <EmptyDeck
                onViewMatches={() => router.push('/matches')}
                onRestart={handleRestart}
                matchCount={matchedProfiles.length}
              />
            ) : (
              <SwipeDeck
                ref={deckRef}
                profiles={profiles}
                index={index}
                onSwipe={handleSwipe}
                onPressDetails={openDetails}
              />
            )}
          </View>
        </View>

        {!isFinished && (
          <ActionBar
            onPass={() => triggerSwipe('left')}
            onLike={() => triggerSwipe('right')}
            onRewind={handleRewind}
            onDetails={() => currentProfile && openDetails(currentProfile)}
            canRewind={index > 0}
            disabled={isBusy}
          />
        )}
      </View>

      <MatchOverlay
        profile={matchProfile}
        onClose={() => setMatchProfile(null)}
        onSendMessage={handleSendMessage}
      />
    </Screen>
  );
}

function EmptyDeck({
  onViewMatches,
  onRestart,
  matchCount,
}: {
  onViewMatches: () => void;
  onRestart: () => void;
  matchCount: number;
}) {
  return (
    <View style={styles.empty}>
      <View style={styles.emptyIcon}>
        <Ionicons name="checkmark-done" size={40} color={colors.accent} />
      </View>
      <Text variant="title" center>
        You&apos;re all caught up
      </Text>
      <Text variant="body" color={colors.textSecondary} center style={styles.emptyText}>
        {matchCount > 0
          ? `You made ${matchCount} ${matchCount === 1 ? 'match' : 'matches'}. Say hello, or start over to see profiles again.`
          : 'No more profiles for now. Start over to revisit them.'}
      </Text>
      <View style={styles.emptyActions}>
        {matchCount > 0 && <Button label="View matches" onPress={onViewMatches} />}
        <Button label="Start over" variant="secondary" onPress={onRestart} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  inner: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  headerWrap: { gap: spacing.sm, paddingTop: spacing.xs },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: colors.accent,
  },
  deckFrame: {
    flex: 1,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    borderRadius: radius.xxl,
    padding: 3,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  deckArea: {
    flex: 1,
    borderRadius: radius.xxl - 2,
    overflow: 'hidden',
    backgroundColor: colors.surfaceMuted,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.xxl - 2,
  },
  emptyIcon: {
    width: 88,
    height: 88,
    borderRadius: radius.pill,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyText: { marginBottom: spacing.lg },
  emptyActions: { alignSelf: 'stretch', gap: spacing.sm },
});
