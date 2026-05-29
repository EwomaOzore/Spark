/** A single dating profile shown in the swipe deck. */
export interface Profile {
  id: string;
  name: string;
  age: number;
  /** Short, human-friendly location label, e.g. "2 km away". */
  distance: string;
  /** Job title or headline shown under the name. */
  occupation: string;
  /** One or two sentence bio. */
  bio: string;
  /** Free-form interest tags rendered as chips. */
  interests: string[];
  /** Primary (and any additional) photo URLs. */
  photos: string[];
}

/** The direction a card was swiped. */
export type SwipeDirection = 'left' | 'right';
