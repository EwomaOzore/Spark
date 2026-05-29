import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import {
  forwardRef,
  useImperativeHandle,
  useEffect,
} from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Tag, Text } from '@/components';
import { colors, radius, shadows, spacing } from '@/theme';
import type { Profile, SwipeDirection } from '@/types/profile';

import {
  MAX_ROTATION,
  STACK_SCALE,
  STACK_TRANSLATE_Y,
  SWIPE_OUT_DISTANCE,
  SWIPE_THRESHOLD,
  SWIPE_VELOCITY,
  SCREEN_WIDTH,
} from './constants';

export interface SwipeCardHandle {
  /** Programmatically fling the card (used by the action buttons). */
  swipe: (direction: SwipeDirection) => void;
}

interface SwipeCardProps {
  profile: Profile;
  /** Only the top card is interactive; cards behind are passive. */
  isTop: boolean;
  onSwipe: (direction: SwipeDirection) => void;
  onPressDetails: () => void;
}

const SPRING = { damping: 18, stiffness: 180, mass: 0.6 };

const FILL = { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 } as const;

export const SwipeCard = forwardRef<SwipeCardHandle, SwipeCardProps>(
  function SwipeCard({ profile, isTop, onSwipe, onPressDetails }, ref) {
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    // 0 = resting behind, 1 = promoted to the top of the stack.
    const promoted = useSharedValue(isTop ? 1 : 0);

    useEffect(() => {
      promoted.value = withSpring(isTop ? 1 : 0, SPRING);
    }, [isTop, promoted]);

    const flingOut = (direction: SwipeDirection) => {
      'worklet';
      const toX = direction === 'right' ? SWIPE_OUT_DISTANCE : -SWIPE_OUT_DISTANCE;
      translateX.value = withTiming(toX, { duration: 260 }, (finished) => {
        if (finished) {
          runOnJS(onSwipe)(direction);
        }
      });
    };

    useImperativeHandle(ref, () => ({
      swipe: (direction) => flingOut(direction),
    }));

    const pan = Gesture.Pan()
      .enabled(isTop)
      .onChange((event) => {
        translateX.value += event.changeX;
        translateY.value += event.changeY;
      })
      .onEnd((event) => {
        const shouldSwipe =
          Math.abs(translateX.value) > SWIPE_THRESHOLD ||
          Math.abs(event.velocityX) > SWIPE_VELOCITY;

        if (shouldSwipe) {
          flingOut(translateX.value > 0 ? 'right' : 'left');
        } else {
          translateX.value = withSpring(0, SPRING);
          translateY.value = withSpring(0, SPRING);
        }
      });

    const cardStyle = useAnimatedStyle(() => {
      const rotate = interpolate(
        translateX.value,
        [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
        [-MAX_ROTATION, 0, MAX_ROTATION],
        Extrapolation.CLAMP,
      );
      const restingScale = interpolate(
        promoted.value,
        [0, 1],
        [STACK_SCALE, 1],
      );
      const restingTranslateY = interpolate(
        promoted.value,
        [0, 1],
        [STACK_TRANSLATE_Y, 0],
      );
      return {
        transform: [
          { translateX: translateX.value },
          { translateY: translateY.value + restingTranslateY },
          { rotateZ: `${rotate}deg` },
          { scale: restingScale },
        ],
      };
    });

    const likeStyle = useAnimatedStyle(() => ({
      opacity: interpolate(
        translateX.value,
        [0, SWIPE_THRESHOLD],
        [0, 1],
        Extrapolation.CLAMP,
      ),
    }));

    const nopeStyle = useAnimatedStyle(() => ({
      opacity: interpolate(
        translateX.value,
        [-SWIPE_THRESHOLD, 0],
        [1, 0],
        Extrapolation.CLAMP,
      ),
    }));

    return (
      <Animated.View style={[styles.card, shadows.card, cardStyle]}>
        <GestureDetector gesture={pan}>
          <Pressable
            style={styles.fill}
            onPress={isTop ? onPressDetails : undefined}
            accessibilityRole="button"
            accessibilityLabel={`${profile.name}, ${profile.age}. Open profile`}
          >
            <Image
              source={{ uri: profile.photos[0] }}
              style={styles.image}
              contentFit="cover"
              transition={250}
              cachePolicy="memory-disk"
            />

            <LinearGradient
              colors={['transparent', 'rgba(11,11,15,0.05)', 'rgba(11,11,15,0.85)']}
              locations={[0.4, 0.6, 1]}
              style={styles.gradient}
            />

            {/* Decision stamps */}
            <Animated.View style={[styles.stamp, styles.likeStamp, likeStyle]}>
              <Text variant="heading" color={colors.like} style={styles.stampText}>
                LIKE
              </Text>
            </Animated.View>
            <Animated.View style={[styles.stamp, styles.nopeStamp, nopeStyle]}>
              <Text variant="heading" color={colors.textInverse} style={styles.stampText}>
                NOPE
              </Text>
            </Animated.View>

            <View style={styles.info}>
              <View style={styles.nameRow}>
                <Text variant="title" color={colors.textInverse}>
                  {profile.name}
                </Text>
                <Text variant="title" color={colors.textInverse} style={styles.age}>
                  {profile.age}
                </Text>
              </View>

              <View style={styles.metaRow}>
                <Ionicons name="briefcase-outline" size={14} color={colors.textInverse} />
                <Text variant="caption" color={colors.textInverse} style={styles.metaText}>
                  {profile.occupation}
                </Text>
                <Text variant="caption" color={colors.textInverse} style={styles.metaDot}>
                  •
                </Text>
                <Ionicons name="location-outline" size={14} color={colors.textInverse} />
                <Text variant="caption" color={colors.textInverse} style={styles.metaText}>
                  {profile.distance}
                </Text>
              </View>

              <View style={styles.tags}>
                {profile.interests.slice(0, 3).map((interest) => (
                  <Tag key={interest} label={interest} emphasis="accent" />
                ))}
              </View>
            </View>
          </Pressable>
        </GestureDetector>
      </Animated.View>
    );
  },
);

const styles = StyleSheet.create({
  card: {
    ...FILL,
    borderRadius: radius.xl,
    backgroundColor: colors.surfaceMuted,
    overflow: 'hidden',
  },
  fill: { flex: 1 },
  image: { ...FILL },
  gradient: { ...FILL },
  info: {
    position: 'absolute',
    left: spacing.xl,
    right: spacing.xl,
    bottom: spacing.xl,
    gap: spacing.md,
  },
  nameRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm },
  age: { fontWeight: '400' },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  metaText: { color: colors.textInverse, fontWeight: '600' },
  metaDot: { color: colors.textInverse, marginHorizontal: spacing.xs },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  stamp: {
    position: 'absolute',
    top: spacing.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
    borderWidth: 3,
  },
  likeStamp: {
    left: spacing.xl,
    borderColor: colors.like,
    transform: [{ rotate: '-14deg' }],
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  nopeStamp: {
    right: spacing.xl,
    borderColor: colors.textInverse,
    transform: [{ rotate: '14deg' }],
    backgroundColor: 'rgba(11,11,15,0.35)',
  },
  stampText: { letterSpacing: 2, fontWeight: '800' },
});
