/** 禄丰驾驶舱 Figma 设计稿基准 */
export const DESIGN_WIDTH = 1920;
export const DESIGN_HEIGHT = 720;

export function getScreenScale(
  viewportWidth = window.innerWidth,
  viewportHeight = window.innerHeight,
) {
  const widthScale = viewportWidth / DESIGN_WIDTH;
  const heightScale = viewportHeight / DESIGN_HEIGHT;

  if (!Number.isFinite(widthScale) || !Number.isFinite(heightScale)) {
    return 1;
  }

  return Math.min(widthScale, heightScale);
}

/**
 * Ctrl +/- 浏览器缩放只改变 innerWidth，outerWidth 通常不变。
 * 用 outer 判断是否真实窗口 resize，避免与 transform: scale() 双重缩放。
 */
export function isWindowSizeChange(prevOuterWidth, prevOuterHeight) {
  return (
    window.outerWidth !== prevOuterWidth ||
    window.outerHeight !== prevOuterHeight
  );
}
