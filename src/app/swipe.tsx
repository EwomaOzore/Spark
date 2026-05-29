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

export default function SwipeScreen() {
  const router = useRouter();
  const deckRef = useRef<SwipeDeckHandle>(null);
  const { like, pass, rewind, reset, matchedProfiles } = useMatches();

  const [index, setIndex] = useState(0);
  const [matchProfile, setMatchProfile] = useState<Profile | null>(null);

  const isFinished = index >= profiles.length;

  const handleSwipe = useCallback(
    (profile: Profile, direction: SwipeDirection) => {
      if (direction === 'right') {
        const isMatch = like(profile);
        if (isMatch) {
          Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Success,
          ).catch(() => {});
          setMatchProfile(profile);
        }
      } else {
        pass(profile);
      }
      setIndex((current) => current + 1);
    },
    [like, pass],
  );

  const triggerSwipe = useCallback((direction: SwipeDirection) => {
    deckRef.current?.swipe(direction);
  }, []);

  const handleRewind = useCallback(() => {
    if (index === 0) return;
    rewind();
    setIndex((current) => current - 1);
  }, [index, rewind]);

  const handleRestart = useCallback(() => {
    reset();
    setIndex(0);
  }, [reset]);

  const openDetails = useCallback(
    (profile: Profile) => router.push(`/profile/${profile.id}`),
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
    <Screen edges={['top', 'bottom']}>
      <Header
        title="Discover"
        onBack={() => router.back()}
        rightIcon="chatbubbles-outline"
        onRightPress={() => router.push('/matches')}
        rightBadge={matchedProfiles.length}
        rightAccessibilityLabel="View your matches"
      />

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

      {!isFinished && (
        <ActionBar
          onPass={() => triggerSwipe('left')}
          onLike={() => triggerSwipe('right')}
          onRewind={handleRewind}
          onDetails={() => openDetails(profiles[index])}
          canRewind={index > 0}
        />
      )}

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
        {matchCount > 0 && (
          <Button label="View matches" onPress={onViewMatches} />
        )}
        <Button label="Start over" variant="secondary" onPress={onRestart} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  deckArea: { flex: 1, marginVertical: spacing.md },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: radius.pill,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  emptyText: { marginBottom: spacing.lg },
  emptyActions: { alignSelf: 'stretch', gap: spacing.sm },
});
