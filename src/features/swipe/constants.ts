import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const SCREEN_WIDTH = width;
export const SCREEN_HEIGHT = Dimensions.get('window').height;

export const SWIPE_THRESHOLD = width * 0.28;
export const SWIPE_VELOCITY = 800;
export const SWIPE_OUT_DISTANCE = width * 1.5;
export const MAX_ROTATION = 12;
export const STACK_SCALE = 0.94;
export const STACK_TRANSLATE_Y = 14;
