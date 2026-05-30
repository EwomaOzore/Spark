import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { forwardRef, useEffect, useImperativeHandle } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  runOnUI,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Tag, Text } from '@/components';
import { colors, gradients, radius, shadows, spacing } from '@/theme';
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
  swipe: (direction: SwipeDirection) => void;
}

interface SwipeCardProps {
  profile: Profile;
  isTop: boolean;
  onSwipe: (direction: SwipeDirection) => void;
  onPressDetails: () => void;
}

const SPRING = { damping: 18, stiffness: 180, mass: 0.6 };
const FILL = { position: 'absolute' as const, top: 0, left: 0, right: 0, bottom: 0 };

export const SwipeCard = forwardRef<SwipeCardHandle, SwipeCardProps>(
  function SwipeCard({ profile, isTop, onSwipe, onPressDetails }, ref) {
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const promoted = useSharedValue(isTop ? 1 : 0);
    const isLocked = useSharedValue(false);

    useEffect(() => {
      if (isTop) {
        translateX.value = 0;
        translateY.value = 0;
        isLocked.value = false;
      }
      promoted.value = withSpring(isTop ? 1 : 0, SPRING);
    }, [isTop, promoted, translateX, translateY, isLocked]);

    const notifySwipe = (direction: SwipeDirection) => {
      onSwipe(direction);
    };

    const commitSwipe = (direction: SwipeDirection) => {
      'worklet';
      if (isLocked.value) {
        return;
      }
      isLocked.value = true;

      const toX =
        direction === 'right' ? SWIPE_OUT_DISTANCE : -SWIPE_OUT_DISTANCE;

      translateX.value = withTiming(toX, { duration: 280 }, (finished) => {
        if (finished) {
          runOnJS(notifySwipe)(direction);
        }
      });
    };

    useImperativeHandle(ref, () => ({
      swipe: (direction) => {
        runOnUI(commitSwipe)(direction);
      },
    }));

    const pan = Gesture.Pan()
      .enabled(isTop)
      .activeOffsetX([-12, 12])
      .failOffsetY([-28, 28])
      .onChange((event) => {
        if (isLocked.value) {
          return;
        }
        translateX.value += event.changeX;
        translateY.value += event.changeY;
      })
      .onEnd((event) => {
        if (isLocked.value) {
          return;
        }

        const shouldSwipe =
          Math.abs(translateX.value) > SWIPE_THRESHOLD ||
          Math.abs(event.velocityX) > SWIPE_VELOCITY;

        if (shouldSwipe) {
          commitSwipe(translateX.value > 0 ? 'right' : 'left');
        } else {
          translateX.value = withSpring(0, SPRING);
          translateY.value = withSpring(0, SPRING);
        }
      });

    const tap = Gesture.Tap()
      .enabled(isTop)
      .maxDuration(250)
      .maxDistance(12)
      .onEnd(() => {
        if (!isLocked.value) {
          runOnJS(onPressDetails)();
        }
      });

    const gesture = Gesture.Exclusive(pan, tap);

    const cardStyle = useAnimatedStyle(() => {
      const rotate = interpolate(
        translateX.value,
        [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
        [-MAX_ROTATION, 0, MAX_ROTATION],
        Extrapolation.CLAMP,
      );
      const restingScale = interpolate(promoted.value, [0, 1], [STACK_SCALE, 1]);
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

    const bioPreview =
      profile.bio.length > 72 ? `${profile.bio.slice(0, 72)}…` : profile.bio;

    return (
      <Animated.View style={[styles.cardOuter, shadows.card, cardStyle]}>
        <GestureDetector gesture={gesture}>
          <View style={styles.card}>
            <Image
              source={{ uri: profile.photos[0] }}
              style={styles.image}
              contentFit="cover"
              transition={300}
              cachePolicy="memory-disk"
            />

            <LinearGradient
              colors={[...gradients.cardOverlay]}
              locations={[0.35, 0.55, 1]}
              style={styles.gradient}
            />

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

            <View style={styles.infoPanel}>
              <View style={styles.nameRow}>
                <Text variant="title" color={colors.textInverse}>
                  {profile.name}
                </Text>
                <View style={styles.agePill}>
                  <Text variant="bodyStrong" color={colors.textInverse}>
                    {profile.age}
                  </Text>
                </View>
              </View>

              <View style={styles.metaRow}>
                <Ionicons name="briefcase-outline" size={14} color={colors.textInverse} />
                <Text variant="caption" color={colors.textInverse} style={styles.metaText}>
                  {profile.occupation}
                </Text>
                <View style={styles.metaDot} />
                <Ionicons name="location-outline" size={14} color={colors.textInverse} />
                <Text variant="caption" color={colors.textInverse} style={styles.metaText}>
                  {profile.distance}
                </Text>
              </View>

              <Text variant="caption" color={colors.textInverse} style={styles.bio}>
                {bioPreview}
              </Text>

              <View style={styles.tags}>
                {profile.interests.slice(0, 3).map((interest) => (
                  <Tag key={interest} label={interest} emphasis="glass" />
                ))}
              </View>
            </View>
          </View>
        </GestureDetector>
      </Animated.View>
    );
  },
);

const styles = StyleSheet.create({
  cardOuter: {
    ...FILL,
    borderRadius: radius.xxl,
  },
  card: {
    flex: 1,
    borderRadius: radius.xxl,
    overflow: 'hidden',
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  image: { ...FILL },
  gradient: { ...FILL },
  infoPanel: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.lg,
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.glassDark,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  agePill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
    backgroundColor: colors.glass,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, flexWrap: 'wrap' },
  metaText: { color: colors.textInverse, fontWeight: '600' },
  metaDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.glassBorder,
    marginHorizontal: spacing.xs,
  },
  bio: { lineHeight: 18, marginTop: 2, opacity: 0.9 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.xs },
  stamp: {
    position: 'absolute',
    top: spacing.xl,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 3,
  },
  likeStamp: {
    left: spacing.xl,
    borderColor: colors.like,
    transform: [{ rotate: '-12deg' }],
    backgroundColor: colors.surface,
  },
  nopeStamp: {
    right: spacing.xl,
    borderColor: colors.textInverse,
    transform: [{ rotate: '12deg' }],
    backgroundColor: colors.glassDark,
  },
  stampText: { letterSpacing: 3, fontWeight: '800' },
});
