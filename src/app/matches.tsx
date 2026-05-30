import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { Button, Header, Screen, Tag, Text } from '@/components';
import { useMatches } from '@/store/matches-context';
import { colors, radius, shadows, spacing } from '@/theme';
import type { Profile } from '@/types/profile';

export default function MatchesScreen() {
  const router = useRouter();
  const { matchedProfiles } = useMatches();

  return (
    <Screen edges={['top', 'bottom']} ambient>
      <Header title="Your Matches" onBack={() => router.back()} backIcon="close" />

      {matchedProfiles.length === 0 ? (
        <EmptyMatches onDiscover={() => router.replace('/swipe')} />
      ) : (
        <FlatList
          data={matchedProfiles}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text variant="overline">Connections</Text>
              <Text variant="caption" color={colors.textSecondary}>
                {matchedProfiles.length}{' '}
                {matchedProfiles.length === 1 ? 'match' : 'matches'}. Tap to chat.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <MatchRow
              profile={item}
              onPress={() => router.push(`/profile/${item.id}`)}
            />
          )}
        />
      )}
    </Screen>
  );
}

function MatchRow({ profile, onPress }: { profile: Profile; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open chat with ${profile.name}`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <View style={styles.avatarWrap}>
        <Image
          source={{ uri: profile.photos[0] }}
          style={styles.avatar}
          contentFit="cover"
          transition={200}
        />
      </View>
      <View style={styles.rowBody}>
        <Text variant="bodyStrong">
          {profile.name}, {profile.age}
        </Text>
        <Text variant="caption" color={colors.textSecondary} numberOfLines={1}>
          {profile.occupation} • {profile.distance}
        </Text>
        <View style={styles.rowTags}>
          {profile.interests.slice(0, 2).map((interest) => (
            <Tag key={interest} label={interest} />
          ))}
        </View>
      </View>
      <View style={styles.chatBtn}>
        <Ionicons name="chatbubble-ellipses" size={20} color={colors.textInverse} />
      </View>
    </Pressable>
  );
}

function EmptyMatches({ onDiscover }: { onDiscover: () => void }) {
  return (
    <View style={styles.empty}>
      <View style={styles.emptyIcon}>
        <Ionicons name="heart-outline" size={40} color={colors.accent} />
      </View>
      <Text variant="title" center>
        No matches yet
      </Text>
      <Text variant="body" color={colors.textSecondary} center style={styles.emptyText}>
        When you and someone both like each other, they will appear here. Keep swiping!
      </Text>
      <Button label="Back to discovering" fullWidth={false} onPress={onDiscover} />
    </View>
  );
}

const styles = StyleSheet.create({
  list: { paddingVertical: spacing.md, gap: spacing.md },
  listHeader: { gap: spacing.xs, marginBottom: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.floating,
  },
  rowPressed: { backgroundColor: colors.surfaceMuted, transform: [{ scale: 0.99 }] },
  avatarWrap: {
    padding: 3,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.accent,
  },
  avatar: { width: 60, height: 60, borderRadius: 30 },
  rowBody: { flex: 1, gap: spacing.xs },
  rowTags: { flexDirection: 'row', gap: spacing.xs, marginTop: spacing.xs },
  chatBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.accent,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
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
});
