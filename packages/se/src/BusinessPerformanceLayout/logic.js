export const BUSINESS_PERFORMANCE_LAYOUT_WIDTH = 402;
export const BUSINESS_PERFORMANCE_LAYOUT_HEIGHT = 640;

export const BUSINESS_PERFORMANCE_LAYOUT_SECTION_TITLE = '生产端';
export const BUSINESS_PERFORMANCE_LAYOUT_MONITORING_TITLE = '倒虹管防护';

export const BUSINESS_PERFORMANCE_LAYOUT_SECTIONS = {
  sectionTitle: {
    top: 0,
    height: 31,
  },
  businessPerformance: {
    top: 40,
    height: 162,
  },
  realtimeMonitoring: {
    top: 218,
    height: 422,
  },
};

export function normalizeBusinessPerformanceLayoutStyle(style = {}) {
  if (!style || typeof style !== 'object') {
    return {};
  }

  return { ...style };
}
