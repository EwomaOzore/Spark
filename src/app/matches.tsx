import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { Button, Header, Screen, Tag, Text } from '@/components';
import { useMatches } from '@/store/matches-context';
import { colors, radius, spacing } from '@/theme';
import type { Profile } from '@/types/profile';

export default function MatchesScreen() {
  const router = useRouter();
  const { matchedProfiles } = useMatches();

  return (
    <Screen edges={['top', 'bottom']}>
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
            <Text variant="caption" color={colors.textSecondary} style={styles.count}>
              {matchedProfiles.length}{' '}
              {matchedProfiles.length === 1 ? 'connection' : 'connections'} — say hello
            </Text>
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
      <Image
        source={{ uri: profile.photos[0] }}
        style={styles.avatar}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.rowBody}>
        <View style={styles.rowTop}>
          <Text variant="bodyStrong">
            {profile.name}, {profile.age}
          </Text>
        </View>
        <Text variant="caption" color={colors.textSecondary} numberOfLines={1}>
          {profile.occupation} • {profile.distance}
        </Text>
        <View style={styles.rowTags}>
          {profile.interests.slice(0, 2).map((interest) => (
            <Tag key={interest} label={interest} />
          ))}
        </View>
      </View>
      <Ionicons name="chatbubble-ellipses" size={22} color={colors.accent} />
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
        Keep swiping to find people you click with. Your matches will appear here.
      </Text>
      <Button label="Back to discovering" fullWidth={false} onPress={onDiscover} />
    </View>
  );
}

const styles = StyleSheet.create({
  list: { paddingVertical: spacing.md, gap: spacing.sm },
  count: { marginBottom: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rowPressed: { backgroundColor: colors.surfaceMuted },
  avatar: { width: 64, height: 64, borderRadius: radius.pill },
  rowBody: { flex: 1, gap: spacing.xs },
  rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rowTags: { flexDirection: 'row', gap: spacing.xs, marginTop: spacing.xs },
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
});
