import { StyleSheet, View, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { colors, layout } from '@/theme';

import { DecorativeBackground } from './DecorativeBackground';

interface ScreenProps {
  children: React.ReactNode;
  edges?: Edge[];
  padded?: boolean;
  centerContent?: boolean;
  backgroundColor?: string;
  ambient?: boolean | 'welcome';
  style?: ViewStyle;
}

export function Screen({
  children,
  edges = ['top', 'bottom'],
  padded = true,
  centerContent = false,
  backgroundColor = colors.background,
  ambient = false,
  style,
}: ScreenProps) {
  const ambientVariant = ambient === 'welcome' ? 'welcome' : 'subtle';

  return (
    <SafeAreaView edges={edges} style={[styles.safe, { backgroundColor }]}>
      {ambient ? (
        <DecorativeBackground variant={ambientVariant} />
      ) : null}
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
