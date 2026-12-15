/** @vtx/ol-map fitView 默认 padding: [top, right, bottom, left] */
export const DEFAULT_FIT_VIEW_PADDING = [100, 400, 100, 400];

/**
 * 按屏幕高度比例生成不对称 padding，使 fitView 后点位略低于视口中心。
 * 正值下移（增大 top padding、减小 bottom padding）。
 */
export function resolveFitViewPadding(map, screenOffsetRatio, basePadding = DEFAULT_FIT_VIEW_PADDING) {
  if (!screenOffsetRatio) {
    return basePadding;
  }

  const height = map?.getSize?.()?.[1] || 0;
  const offsetPx = Math.round(height * screenOffsetRatio);
  const [top, right, bottom, left] = basePadding;

  return [top + offsetPx, right, Math.max(0, bottom - offsetPx), left];
}

export default function setupFitViewScreenOffset(map, screenOffsetRatio = 0) {
  if (!map || !screenOffsetRatio || map.__seFitViewScreenOffset) {
    return;
  }

  map.__seFitViewScreenOffset = true;

  const originalFitView = map.fitView.bind(map);
  map.fitView = (target, options = {}) => {
    const basePadding = options.padding || DEFAULT_FIT_VIEW_PADDING;
    const padding = resolveFitViewPadding(map, screenOffsetRatio, basePadding);

    return originalFitView(target, {
      ...options,
      padding,
    });
  };
}
