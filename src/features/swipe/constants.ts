import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const SCREEN_WIDTH = width;
export const SCREEN_HEIGHT = height;

/** Horizontal drag (px) past which a release commits the swipe. */
export const SWIPE_THRESHOLD = width * 0.28;

/** Release velocity (px/s) that commits a swipe even below the distance threshold. */
export const SWIPE_VELOCITY = 800;

/** How far off-screen a card flies when dismissed. */
export const SWIPE_OUT_DISTANCE = width * 1.5;

/** Max rotation (deg) applied at the edges of the drag. */
export const MAX_ROTATION = 12;

/** Resting transform for the card sitting behind the top card. */
export const STACK_SCALE = 0.94;
export const STACK_TRANSLATE_Y = 14;
