export interface Profile {
  id: string;
  name: string;
  age: number;
  distance: string;
  occupation: string;
  bio: string;
  interests: string[];
  photos: string[];
}

export type SwipeDirection = 'left' | 'right';
