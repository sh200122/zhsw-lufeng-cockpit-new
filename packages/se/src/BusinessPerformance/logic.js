export const BUSINESS_PERFORMANCE_WIDTH = 400;

export const BUSINESS_PERFORMANCE_BENEFIT_STATISTICS_URL =
  '/cloud/zhsw-lufeng/api/productionDayReport/benefitStatistics';

export const PLACEHOLDER = '-';

export const DEFAULT_BUSINESS_PERFORMANCE_MODEL = {
  title: '经营成效',
  metrics: [
    {
      key: 'chemicalConsumption',
      label: '吨水药耗',
      value: PLACEHOLDER,
      unit: 'kg',
      icon: 'dsyh',
    },
    {
      key: 'chlorineComplianceRate',
      label: '出厂余氯达标率',
      value: PLACEHOLDER,
      unit: '%',
      icon: 'ccyldbl',
    },
  ],
  compare: {
    label: '环比',
    value: PLACEHOLDER,
    unit: '%',
    trend: 'down',
    type: 'huanbi',
    dotType: 'green',
  },
  stability: {
    prefix: '连续稳定',
    value: PLACEHOLDER,
    unit: '天',
  },
};

function isPresent(value) {
  return value !== null && value !== undefined && value !== '';
}

export function isBusinessPerformancePlaceholder(value) {
  return value === PLACEHOLDER;
}

function toDisplayNumber(value) {
  if (!isPresent(value)) {
    return PLACEHOLDER;
  }

  const next = Number(value);
  return Number.isFinite(next) ? next : PLACEHOLDER;
}

function formatTonWaterDrugConsumption(value) {
  if (!isPresent(value)) {
    return PLACEHOLDER;
  }

  const next = Number(value);
  if (!Number.isFinite(next)) {
    return PLACEHOLDER;
  }

  return Number(next.toFixed(2));
}

function resolveHuanTrend(rate) {
  const next = Number(rate);
  if (!Number.isFinite(next) || next === 0) {
    return 'down';
  }
  return next < 0 ? 'down' : 'up';
}

function resolveHuanDotType(rate) {
  const next = Number(rate);
  if (!Number.isFinite(next) || next === 0) {
    return 'green';
  }
  return next < 0 ? 'green' : 'red';
}

export function normalizeBusinessPerformanceCompare(compare = {}) {
  const merged = {
    ...DEFAULT_BUSINESS_PERFORMANCE_MODEL.compare,
    ...compare,
    unit: '%',
  };

  if (isBusinessPerformancePlaceholder(merged.value)) {
    return {
      ...merged,
      trend: 'down',
      dotType: 'green',
    };
  }

  const numericValue = Number(merged.value);
  if (Number.isFinite(numericValue) && numericValue === 0) {
    return {
      ...merged,
      trend: 'down',
      dotType: 'green',
      type: merged.type || 'huanbi',
    };
  }

  const rawRate = merged.rawRate ?? merged.huanRate;
  let trend = merged.trend;
  let dotType = merged.dotType;

  if (rawRate !== undefined && rawRate !== null && rawRate !== '') {
    trend = resolveHuanTrend(rawRate);
    dotType = resolveHuanDotType(rawRate);
  } else {
    if (trend !== 'down' && trend !== 'up') {
      trend = dotType === 'green' ? 'down' : 'up';
    }

    dotType = trend === 'down' ? 'green' : 'red';
  }

  return {
    ...merged,
    trend,
    dotType,
    type: merged.type || 'huanbi',
  };
}

export function isBusinessPerformanceCompareDown(compare = {}) {
  return normalizeBusinessPerformanceCompare(compare).trend === 'down';
}

function formatHuanRate(rate) {
  if (!isPresent(rate)) {
    return PLACEHOLDER;
  }

  const next = Number(rate);
  if (!Number.isFinite(next)) {
    return PLACEHOLDER;
  }

  return Math.abs(Number((next * 100).toFixed(2)));
}

export function buildBusinessPerformanceModelFromBenefitStatistics(data = {}) {
  const tonWaterDrugConsumption = formatTonWaterDrugConsumption(
    data.tonWaterDrugConsumption,
  );
  const outgoingResidualChlorinePassRate = toDisplayNumber(
    data.outgoingResidualChlorinePassRate,
  );
  const huanRate = data.tonWaterDrugConsumptionHuanRate;

  return {
    title: DEFAULT_BUSINESS_PERFORMANCE_MODEL.title,
    metrics: [
      {
        key: 'chemicalConsumption',
        label: '吨水药耗',
        value: tonWaterDrugConsumption,
        unit: 'kg',
        icon: 'dsyh',
      },
      {
        key: 'chlorineComplianceRate',
        label: '出厂余氯达标率',
        value: outgoingResidualChlorinePassRate,
        unit: '%',
        icon: 'ccyldbl',
      },
    ],
    compare: {
      label: '环比',
      value: formatHuanRate(huanRate),
      unit: '%',
      trend: resolveHuanTrend(huanRate),
      type: 'huanbi',
      dotType: resolveHuanDotType(huanRate),
      rawRate: huanRate,
    },
    stability: {
      prefix: '连续稳定',
      value: toDisplayNumber(data.continuousStableDays),
      unit: '天',
    },
  };
}

export function normalizeBusinessPerformanceModel(model) {
  const source = model || DEFAULT_BUSINESS_PERFORMANCE_MODEL;

  return {
    title: source.title ?? DEFAULT_BUSINESS_PERFORMANCE_MODEL.title,
    metrics: Array.isArray(source.metrics) && source.metrics.length
      ? source.metrics.map((item, index) => {
          const merged = {
            ...DEFAULT_BUSINESS_PERFORMANCE_MODEL.metrics[index],
            ...item,
          };

          if (merged.key === 'chemicalConsumption') {
            merged.value = formatTonWaterDrugConsumption(merged.value);
          } else if (merged.value !== undefined) {
            merged.value = toDisplayNumber(merged.value);
          }

          return merged;
        })
      : DEFAULT_BUSINESS_PERFORMANCE_MODEL.metrics,
    compare: normalizeBusinessPerformanceCompare(source.compare),
    stability: {
      ...DEFAULT_BUSINESS_PERFORMANCE_MODEL.stability,
      ...(source.stability || {}),
    },
  };
}
