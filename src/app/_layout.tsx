import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { MatchesProvider } from '@/store/matches-context';
import { colors } from '@/theme';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <MatchesProvider>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.background },
              animation: 'slide_from_right',
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="swipe" />
            <Stack.Screen name="matches" options={{ animation: 'slide_from_bottom' }} />
            <Stack.Screen name="profile/[id]" />
          </Stack>
        </MatchesProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
