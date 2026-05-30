import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { colors, gradients, palette } from '@/theme';

interface DecorativeBackgroundProps {
  variant?: 'subtle' | 'welcome';
}

export function DecorativeBackground({ variant = 'subtle' }: DecorativeBackgroundProps) {
  const strong = variant === 'welcome';

  return (
    <View style={styles.root} pointerEvents="none">
      <LinearGradient colors={[...gradients.surface]} style={styles.fill} />
      <View
        style={[
          styles.orb,
          styles.orbTopRight,
          strong && styles.orbTopRightStrong,
        ]}
      />
      <View style={[styles.orb, styles.orbBottomLeft]} />
      {strong ? <View style={[styles.orb, styles.orbMid]} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  fill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  orb: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: colors.accentGlow,
  },
  orbTopRight: {
    width: 280,
    height: 280,
    top: -80,
    right: -100,
    opacity: 0.7,
  },
  orbTopRightStrong: {
    width: 340,
    height: 340,
    opacity: 1,
  },
  orbBottomLeft: {
    width: 200,
    height: 200,
    bottom: 120,
    left: -70,
    opacity: 0.4,
    backgroundColor: palette.grey200,
  },
  orbMid: {
    width: 120,
    height: 120,
    top: '38%',
    right: 24,
    opacity: 0.5,
  },
});
