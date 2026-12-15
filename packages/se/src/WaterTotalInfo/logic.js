export const WATER_TOTAL_INFO_INCREASE_TIP = '环比≥30%时判定为异常骤增';
export const WATER_TOTAL_INFO_DECREASE_TIP = '环比降低30%以上或较前三个月平均值降低30%以上判定为异常骤减';
export const WATER_TOTAL_INFO_ZERO_USE_TIP = '当月用水量小于1吨判定为零吨用水';

export const WATER_TOTAL_INFO_ITEMS = [
  {
    key: 'increase',
    type: 'circular',
    theme: 'green',
    label: '上月水量骤增',
    value: 70,
    unit: '户',
    tip: WATER_TOTAL_INFO_INCREASE_TIP,
  },
  {
    key: 'decrease',
    type: 'circular',
    theme: 'orange',
    label: '上月水量骤减',
    value: 20,
    unit: '户',
    tip: WATER_TOTAL_INFO_DECREASE_TIP,
  },
  {
    key: 'zeroUse',
    type: 'dial',
    label: '本月0吨用水',
    value: 50,
    unit: '户',
    dialValue: 0,
    percent: 0,
    tip: WATER_TOTAL_INFO_ZERO_USE_TIP,
  },
];

export const WATER_USAGE_ANALYSIS_TYPES = {
  suddenIncrease: 'sudden_increase',
  suddenDecrease: 'sudden_decrease',
  zeroWater: 'zero_water',
  currentMonthZeroWater: 'current_month_zero_water',
};

export function formatAnalysisMonth(date = new Date()) {
  const value = date instanceof Date ? date : new Date(date);

  if (Number.isNaN(value.getTime())) {
    return '';
  }

  const month = String(value.getMonth() + 1).padStart(2, '0');
  return `${value.getFullYear()}-${month}`;
}

export function buildWaterUsageAnalysisStatisticsBody(params = {}) {
  const {
    analysisTypes = [],
    analysisMonth = formatAnalysisMonth(),
    page = 0,
    size = 10,
    sort = '',
  } = params;

  return {
    analysisMonth,
    page,
    analysisTypes,
    size,
    sort,
  };
}

export function buildWaterTotalInfoQueryBodies(analysisMonth = formatAnalysisMonth()) {
  return {
    increase: buildWaterUsageAnalysisStatisticsBody({
      analysisMonth,
      analysisTypes: [WATER_USAGE_ANALYSIS_TYPES.suddenIncrease],
      sort: 'monthOnMonthPercentage,DESC',
    }),
    decrease: buildWaterUsageAnalysisStatisticsBody({
      analysisMonth,
      analysisTypes: [WATER_USAGE_ANALYSIS_TYPES.suddenDecrease],
      sort: 'monthOnMonthPercentage,DESC',
    }),
    zeroUse: buildWaterUsageAnalysisStatisticsBody({
      analysisMonth,
      analysisTypes: [
        WATER_USAGE_ANALYSIS_TYPES.zeroWater,
        WATER_USAGE_ANALYSIS_TYPES.currentMonthZeroWater,
      ],
      sort: '',
    }),
  };
}

function toFiniteNumber(value, fallback = 0) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

function normalizeMetricValue(value, fallback = '-') {
  if (value === '-') {
    return '-';
  }

  if (value === null || value === undefined || value === '') {
    return fallback;
  }

  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

function normalizeItem(item, index) {
  const fallback = WATER_TOTAL_INFO_ITEMS[index] || {};
  const label = item?.label || fallback.label || '--';
  const key = item?.key || fallback.key || `water-total-info-${index}`;
  const type = item?.type || fallback.type || 'circular';

  return {
    ...fallback,
    ...item,
    key,
    type,
    label,
    value: normalizeMetricValue(item?.value, fallback.value),
    unit: item?.unit || fallback.unit || '',
    dialValue: toFiniteNumber(item?.dialValue, toFiniteNumber(fallback.dialValue)),
    percent: toFiniteNumber(item?.percent, toFiniteNumber(fallback.percent)),
  };
}

function resolveStatisticsCount(response, analysisType) {
  if (response === undefined || response === null) {
    return '-';
  }

  const data = response?.data;
  if (!data || typeof data !== 'object') {
    return '-';
  }

  const count = data?.[analysisType]?.count;
  return count === undefined || count === null || count === '' ? '-' : count;
}

export function normalizeWaterTotalInfoItems(items = WATER_TOTAL_INFO_ITEMS) {
  const source = Array.isArray(items) && items.length > 0
    ? items
    : WATER_TOTAL_INFO_ITEMS;

  return source.map(normalizeItem);
}

export function buildWaterTotalInfoItemsFromStatistics(statistics = {}) {
  const {
    increase,
    decrease,
    zeroUse,
  } = statistics;

  return normalizeWaterTotalInfoItems([
    {
      ...WATER_TOTAL_INFO_ITEMS[0],
      value: resolveStatisticsCount(increase, WATER_USAGE_ANALYSIS_TYPES.suddenIncrease),
    },
    {
      ...WATER_TOTAL_INFO_ITEMS[1],
      value: resolveStatisticsCount(decrease, WATER_USAGE_ANALYSIS_TYPES.suddenDecrease),
    },
    {
      ...WATER_TOTAL_INFO_ITEMS[2],
      value: resolveStatisticsCount(zeroUse, WATER_USAGE_ANALYSIS_TYPES.currentMonthZeroWater),
    },
  ]);
}
