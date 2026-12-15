export const SERVICE_QUALITY_LAYOUT_WIDTH = 1920;
export const SERVICE_QUALITY_LAYOUT_HEIGHT = 720;

export const SERVICE_QUALITY_PANEL = {
  left: 61,
  top: 91,
  width: 1800,
  height: 544,
};

export const SERVICE_QUALITY_COLUMNS = {
  left: {
    left: 40,
    top: 16,
    width: 403,
  },
  center: {
    left: 495,
    top: 16,
    width: 820,
  },
  right: {
    left: 1350,
    top: 17,
    width: 403,
  },
};

export function normalizeServiceQualityLayoutStyle(style = {}) {
  if (!style || typeof style !== 'object') {
    return {};
  }

  return { ...style };
}
