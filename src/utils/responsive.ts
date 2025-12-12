import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base dimensions for reference (iPhone 12/13/14 dimensions)
const BASE_WIDTH = 430;
const BASE_HEIGHT = 932;

export const vertical = (value: number): number => {
  const heightPercent = (value / BASE_HEIGHT) * 100;
  return PixelRatio.roundToNearestPixel((SCREEN_HEIGHT * heightPercent) / 100);
};

export const horizontal = (value: number): number => {
  const widthPercent = (value / BASE_WIDTH) * 100;
  return PixelRatio.roundToNearestPixel((SCREEN_WIDTH * widthPercent) / 100);
};

export const font = (size: number): number => {
  const scale = Math.min(
    SCREEN_WIDTH / BASE_WIDTH,
    SCREEN_HEIGHT / BASE_HEIGHT,
  );
  return PixelRatio.roundToNearestPixel(size * scale);
};

export const moderateScale = (value: number): number => {
  const scale = Math.min(
    SCREEN_WIDTH / BASE_WIDTH,
    SCREEN_HEIGHT / BASE_HEIGHT,
  );
  return PixelRatio.roundToNearestPixel(value * scale);
};

export const v = vertical;
export const h = horizontal;
export const f = font;
export const ms = moderateScale;

export { SCREEN_WIDTH, SCREEN_HEIGHT };
