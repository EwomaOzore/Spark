import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { Text } from './Text';
import { colors, gradients, radius, shadows, spacing } from '@/theme';

interface SparkLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  style?: ViewStyle;
}

const SIZES = {
  sm: { mark: 36, icon: 18, fontSize: 18 },
  md: { mark: 48, icon: 24, fontSize: 22 },
  lg: { mark: 56, icon: 28, fontSize: 26 },
} as const;

export function SparkLogo({ size = 'md', showWordmark = true, style }: SparkLogoProps) {
  const dim = SIZES[size];

  return (
    <View style={[styles.row, style]}>
      <LinearGradient
        colors={[...gradients.accent]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.mark,
          {
            width: dim.mark,
            height: dim.mark,
            borderRadius: radius.md + 2,
          },
          shadows.accent,
        ]}
      >
        <Ionicons name="heart" size={dim.icon} color={colors.textInverse} />
      </LinearGradient>
      {showWordmark && (
        <Text
          variant="heading"
          style={[styles.wordmark, { fontSize: dim.fontSize, lineHeight: dim.fontSize + 4 }]}
        >
          spark
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  mark: { alignItems: 'center', justifyContent: 'center' },
  wordmark: { letterSpacing: -0.8, fontWeight: '800' },
});
