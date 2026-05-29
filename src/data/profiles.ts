import type { Profile } from '@/types/profile';

import profilesJson from './profiles.json';

/**
 * Mock dataset loaded from local JSON. Typed once here so the rest of the app
 * consumes a strongly-typed `Profile[]` and never touches the raw JSON.
 */
export const profiles: Profile[] = profilesJson as Profile[];

export function getProfileById(id: string): Profile | undefined {
  return profiles.find((profile) => profile.id === id);
}
