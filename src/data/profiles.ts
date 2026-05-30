import type { Profile } from '@/types/profile';

import profilesJson from './profiles.json';

export const profiles: Profile[] = profilesJson as Profile[];

export function getProfileById(id: string): Profile | undefined {
  return profiles.find((profile) => profile.id === id);
}
