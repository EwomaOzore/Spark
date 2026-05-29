import { forwardRef, useImperativeHandle, useRef } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Profile, SwipeDirection } from '@/types/profile';

import { SwipeCard, type SwipeCardHandle } from './SwipeCard';

export interface SwipeDeckHandle {
  swipe: (direction: SwipeDirection) => void;
}

interface SwipeDeckProps {
  profiles: Profile[];
  /** Index of the current top card (owned by the parent screen). */
  index: number;
  onSwipe: (profile: Profile, direction: SwipeDirection) => void;
  onPressDetails: (profile: Profile) => void;
}

/**
 * Renders a small window of the deck (the top card plus the one behind it) and
 * forwards programmatic swipes to the active card. Keeping only two mounted
 * cards keeps gestures smooth regardless of deck size.
 */
export const SwipeDeck = forwardRef<SwipeDeckHandle, SwipeDeckProps>(
  function SwipeDeck({ profiles, index, onSwipe, onPressDetails }, ref) {
    const topCardRef = useRef<SwipeCardHandle>(null);

    useImperativeHandle(ref, () => ({
      swipe: (direction) => topCardRef.current?.swipe(direction),
    }));

    // Two-card window; render back-to-front so the top card sits above.
    const visible = profiles
      .map((profile, i) => ({ profile, i }))
      .filter(({ i }) => i === index || i === index + 1)
      .reverse();

    return (
      <View style={styles.deck} pointerEvents="box-none">
        {visible.map(({ profile, i }) => {
          const isTop = i === index;
          return (
            <SwipeCard
              key={profile.id}
              ref={isTop ? topCardRef : undefined}
              profile={profile}
              isTop={isTop}
              onSwipe={(direction) => onSwipe(profile, direction)}
              onPressDetails={() => onPressDetails(profile)}
            />
          );
        })}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  deck: { flex: 1 },
});
