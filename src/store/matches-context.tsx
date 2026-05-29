import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';

import { profiles as allProfiles, getProfileById } from '@/data/profiles';
import type { Profile, SwipeDirection } from '@/types/profile';

interface SwipeRecord {
  id: string;
  direction: SwipeDirection;
}

interface MatchesState {
  likedIds: string[];
  passedIds: string[];
  matchedIds: string[];
  /** Ordered history so the most recent swipe can be undone. */
  history: SwipeRecord[];
}

type MatchesAction =
  | { type: 'LIKE'; id: string; isMatch: boolean }
  | { type: 'PASS'; id: string }
  | { type: 'REWIND' }
  | { type: 'RESET' };

const initialState: MatchesState = {
  likedIds: [],
  passedIds: [],
  matchedIds: [],
  history: [],
};

/**
 * Deterministic stand-in for "this person liked you back". A real backend would
 * resolve mutual likes; here we hash the id so matches are stable across runs
 * while still feeling varied (~60-70% of right swipes match).
 */
export function willMatch(id: string): boolean {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) % 1000;
  }
  return hash % 10 >= 3;
}

function reducer(state: MatchesState, action: MatchesAction): MatchesState {
  switch (action.type) {
    case 'LIKE': {
      if (state.likedIds.includes(action.id)) return state;
      return {
        ...state,
        likedIds: [...state.likedIds, action.id],
        matchedIds: action.isMatch
          ? [...state.matchedIds, action.id]
          : state.matchedIds,
        history: [...state.history, { id: action.id, direction: 'right' }],
      };
    }
    case 'PASS': {
      if (state.passedIds.includes(action.id)) return state;
      return {
        ...state,
        passedIds: [...state.passedIds, action.id],
        history: [...state.history, { id: action.id, direction: 'left' }],
      };
    }
    case 'REWIND': {
      const last = state.history[state.history.length - 1];
      if (!last) return state;
      return {
        likedIds: state.likedIds.filter((id) => id !== last.id),
        passedIds: state.passedIds.filter((id) => id !== last.id),
        matchedIds: state.matchedIds.filter((id) => id !== last.id),
        history: state.history.slice(0, -1),
      };
    }
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface MatchesContextValue extends MatchesState {
  /** Records a right swipe. Returns whether it produced a match. */
  like: (profile: Profile) => boolean;
  pass: (profile: Profile) => void;
  rewind: () => void;
  reset: () => void;
  matchedProfiles: Profile[];
  lastSwipedId: string | null;
}

const MatchesContext = createContext<MatchesContextValue | null>(null);

export function MatchesProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const like = useCallback((profile: Profile) => {
    const isMatch = willMatch(profile.id);
    dispatch({ type: 'LIKE', id: profile.id, isMatch });
    return isMatch;
  }, []);

  const pass = useCallback((profile: Profile) => {
    dispatch({ type: 'PASS', id: profile.id });
  }, []);

  const rewind = useCallback(() => dispatch({ type: 'REWIND' }), []);
  const reset = useCallback(() => dispatch({ type: 'RESET' }), []);

  const matchedProfiles = useMemo(
    () =>
      state.matchedIds
        .map((id) => getProfileById(id))
        .filter((profile): profile is Profile => Boolean(profile)),
    [state.matchedIds],
  );

  const value = useMemo<MatchesContextValue>(
    () => ({
      ...state,
      like,
      pass,
      rewind,
      reset,
      matchedProfiles,
      lastSwipedId: state.history.at(-1)?.id ?? null,
    }),
    [state, like, pass, rewind, reset, matchedProfiles],
  );

  return <MatchesContext.Provider value={value}>{children}</MatchesContext.Provider>;
}

export function useMatches(): MatchesContextValue {
  const context = useContext(MatchesContext);
  if (!context) {
    throw new Error('useMatches must be used within a MatchesProvider');
  }
  return context;
}

/** Total number of profiles in the deck (handy for empty-state logic). */
export const totalProfiles = allProfiles.length;
