import dayjs from 'dayjs';
import { buildLeakageControlWorkMonthTimeRange } from '../LeakageControlWork/logic';

export const EFFICIENT_MARKETING_RIGHT_LAYOUT_WIDTH = 405;
export const EFFICIENT_MARKETING_RIGHT_LAYOUT_HEIGHT = 640;

export const EFFICIENT_MARKETING_RIGHT_LAYOUT_SECTIONS = {
  toolbar: {
    top: 0,
    height: 32,
  },
  leakageControl: {
    top: 41,
    height: 192,
  },
  leakageControlWork: {
    top: 236,
    height: 433,
  },
};

export function normalizeEfficientMarketingRightLayoutStyle(style = {}) {
  if (!style || typeof style !== 'object') {
    return {};
  }

  return { ...style };
}

export function toLeakageControlMonthValue(value) {
  if (!value) {
    return undefined;
  }

  if (typeof value === 'string') {
    return value;
  }

  if (value?.format) {
    return value.startOf('month').format('YYYY-MM-DD');
  }

  return undefined;
}

export function buildEfficientMarketingMonthRequestParams(monthValue) {
  return buildLeakageControlWorkMonthTimeRange(monthValue);
}

export function toLeakageControlYearValue(value) {
  return toLeakageControlMonthValue(value);
}
