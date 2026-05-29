import { StyleSheet, View, type ViewStyle } from 'react-native';
import {
  SafeAreaView,
  type Edge,
} from 'react-native-safe-area-context';

import { colors, layout } from '@/theme';

interface ScreenProps {
  children: React.ReactNode;
  /** Which edges to inset against the safe area. */
  edges?: Edge[];
  /** Apply the standard horizontal screen padding. */
  padded?: boolean;
  /** Centre content and cap width on large screens. */
  centerContent?: boolean;
  backgroundColor?: string;
  style?: ViewStyle;
}

/**
 * App-wide screen wrapper: handles safe-area insets, background color and the
 * responsive max content width so individual screens stay focused on layout.
 */
export function Screen({
  children,
  edges = ['top', 'bottom'],
  padded = true,
  centerContent = false,
  backgroundColor = colors.background,
  style,
}: ScreenProps) {
  return (
    <SafeAreaView edges={edges} style={[styles.safe, { backgroundColor }]}>
      <View
        style={[
          styles.container,
          padded && styles.padded,
          centerContent && styles.center,
          style,
        ]}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
  },
  padded: { paddingHorizontal: layout.screenPadding },
  center: { justifyContent: 'center' },
});
