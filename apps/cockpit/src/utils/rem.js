import { DESIGN_WIDTH, DESIGN_HEIGHT } from '@/constants/screen';

export const baseSize = 14;

export function initRem(designWidth = DESIGN_WIDTH) {
  const clientWidth = document.documentElement.clientWidth;
  const rem = (clientWidth / designWidth) * baseSize;
  document.documentElement.style.fontSize = `${rem}px`;
}

export function pxToRem(px) {
  return `${px / baseSize}rem`;
}

export function getScreenZoom({
  targetWidth,
  targetHeight,
  refWidth = DESIGN_WIDTH,
  refHeight = DESIGN_HEIGHT,
  precision = 3,
} = {}) {
  const widthScale = Number(targetWidth) / refWidth;
  const heightScale = Number(targetHeight) / refHeight;

  if (
    !Number.isFinite(widthScale) ||
    !Number.isFinite(heightScale) ||
    widthScale <= 0 ||
    heightScale <= 0
  ) {
    return 1;
  }

  return Number(Math.min(widthScale, heightScale).toFixed(precision));
}
