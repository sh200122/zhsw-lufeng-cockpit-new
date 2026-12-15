import dayjs from 'dayjs';

export const NIGHTTIME_LEAKAGE_TITLE = '分区夜间漏损原因';
export const NIGHTTIME_LEAKAGE_SUB_TITLE =
  '对标基准阈值动态研判夜间流量，高校甄别隐藏微量漏损，深挖管网不易察觉的隐性失水点位。';
export const NIGHTTIME_LEAKAGE_CHART_TITLE = '分区名称夜间最小流量趋势';

export const NIGHTTIME_LEAKAGE_LEFT_AXIS_TICKS = [200, 150, 100, 50, 0];
export const NIGHTTIME_LEAKAGE_RIGHT_AXIS_TICKS = [100, 75, 50, 25, 0];
export const NIGHTTIME_LEAKAGE_X_AXIS_LABELS = ['07', '07', '07', '07', '07', '07', '07'];
export const NIGHTTIME_LEAKAGE_LEGEND = [
  { key: 'current', label: '夜间最小流量', color: '#0996EC' },
  { key: 'lastYear', label: '去年同期', color: '#0DE66E' },
];
export const NIGHTTIME_LEAKAGE_LINE_CANVAS_WIDTH = 893;
export const NIGHTTIME_LEAKAGE_LINE_CANVAS_HEIGHT = 98;

export const NIGHTTIME_LEAKAGE_CURRENT_LINE_POINTS = [
  { x: 3, y: 95 },
  { x: 151, y: 42 },
  { x: 299, y: 43 },
  { x: 447, y: 3 },
  { x: 594, y: 83 },
  { x: 742, y: 53 },
  { x: 890, y: 82 },
];

export const NIGHTTIME_LEAKAGE_LAST_YEAR_LINE_POINTS = [
  { x: 3, y: 65 },
  { x: 151, y: 12 },
  { x: 299, y: 13 },
  { x: 447, y: 69 },
  { x: 594, y: 53 },
  { x: 742, y: 3 },
  { x: 890, y: 32 },
];

export const NIGHTTIME_LEAKAGE_DEFAULT_METRICS = [
  {
    key: 'nightMinFlow',
    label: '夜间最小流量',
    value: 2367,
    unit: 'm³/h',
    theme: 'cyan',
    icon: 'yjzxll',
    compares: [
      { key: 'yoy', type: 'tongbi', label: '同比', value: 6.3, trend: 'up', unit: '%', precision: 1 },
      { key: 'mom', type: 'huanbi', label: '环比', value: 6.3, trend: 'up', unit: '%', precision: 1 },
    ],
  },
  {
    key: 'nightAccumulatedUse',
    label: '夜间累计用水量',
    value: 2367,
    unit: 'm³/h',
    theme: 'blue',
    icon: 'yjsysl',
    compares: [
      { key: 'yoy', type: 'tongbi', label: '同比', value: 6.3, trend: 'up', unit: '%', precision: 1 },
      { key: 'mom', type: 'huanbi', label: '环比', value: 6.3, trend: 'down', unit: '%', precision: 1 },
    ],
  },
  {
    key: 'nightReasonableUse',
    label: '夜间合理用水量',
    value: 2367,
    unit: 'm³/h',
    theme: 'green',
    icon: 'yjhlysl',
    compares: [
      { key: 'yoy', type: 'tongbi', label: '同比', value: 6.3, trend: 'up', unit: '%', precision: 1 },
      { key: 'mom', type: 'huanbi', label: '环比', value: 6.3, trend: 'down', unit: '%', precision: 1 },
    ],
  },
];

export const NIGHTTIME_LEAKAGE_DEFAULT_CHART_BARS = [
  { name: '07', line: 51 },
  { name: '07', line: 101 },
  { name: '07', line: 100 },
  { name: '07', line: 138 },
  { name: '07', line: 62 },
  { name: '07', line: 109 },
  { name: '07', line: 81 },
];

const HIDDEN_BAR_COLOR = '#000000';
const PLACEHOLDER = '-';
const VALID_TIME_TYPES = ['year', 'month', 'day'];

function isPresent(value) {
  return value !== null && value !== undefined && value !== '';
}

function toSafeNumber(value, fallback = 0) {
  const nextValue = Number(value);
  return Number.isFinite(nextValue) ? nextValue : fallback;
}

function toMetricValue(value, fallback = 0) {
  if (!isPresent(value)) {
    return toMetricValue(fallback, 0);
  }

  const numberValue = Number(value);
  if (Number.isFinite(numberValue)) {
    return numberValue;
  }

  return String(value);
}

function toCompareValue(value) {
  if (!isPresent(value)) {
    return '';
  }

  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? Math.abs(numberValue) : '';
}

function resolveCompareTrend(value, fallback = 'up') {
  const numberValue = Number(value);

  if (Number.isFinite(numberValue)) {
    return numberValue < 0 ? 'down' : 'up';
  }

  return fallback === 'down' ? 'down' : 'up';
}

function roundAxisStep(value) {
  if (value <= 0) {
    return 1;
  }

  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude;

  if (normalized <= 1) {
    return magnitude;
  }

  if (normalized <= 2) {
    return 2 * magnitude;
  }

  if (normalized <= 5) {
    return 5 * magnitude;
  }

  return 10 * magnitude;
}

function buildAxisTicks(maxValue) {
  const safeMax = Number(maxValue);
  const numericMax = Number.isFinite(safeMax) && safeMax > 0
    ? safeMax
    : NIGHTTIME_LEAKAGE_LEFT_AXIS_TICKS[0];
  const step = roundAxisStep(numericMax / 4) || 1;
  const axisMax = step * 4;

  return Array.from({ length: 5 }, (_, index) => axisMax - index * step);
}

function buildRightAxisTicks(leftAxisTicks = []) {
  if (!Array.isArray(leftAxisTicks) || !leftAxisTicks.length) {
    return NIGHTTIME_LEAKAGE_RIGHT_AXIS_TICKS;
  }

  const leftMax = Number(leftAxisTicks[0]);
  if (!Number.isFinite(leftMax) || leftMax <= 0) {
    return NIGHTTIME_LEAKAGE_RIGHT_AXIS_TICKS;
  }

  const rightMax = leftMax / 2;
  const step = rightMax / 4;

  return Array.from({ length: 5 }, (_, index) =>
    Number((rightMax - index * step).toFixed(2)),
  );
}

function resolveAxisMax(values = []) {
  const maxValue = values.reduce((result, item) => {
    const numeric = Number(item);
    return Number.isFinite(numeric) ? Math.max(result, numeric) : result;
  }, 0);

  if (maxValue <= 0) {
    return NIGHTTIME_LEAKAGE_LEFT_AXIS_TICKS[0];
  }

  const step = roundAxisStep(maxValue / 4) || 1;
  return step * 4;
}

function normalizeCompare(compare, fallback, options = {}) {
  const { useFallback = true } = options;
  const source = compare || fallback || {};
  const resolvedValue = isPresent(source.value)
    ? source.value
    : (useFallback ? fallback?.value : '');

  return {
    key: source.key ?? fallback?.key ?? '',
    type: source.type ?? fallback?.type ?? 'tongbi',
    label: source.label ?? fallback?.label ?? '同比',
    value: toCompareValue(resolvedValue),
    trend: source.trend ?? resolveCompareTrend(resolvedValue, useFallback ? fallback?.trend : 'up'),
    unit: source.unit ?? fallback?.unit ?? '%',
    precision: Number.isFinite(Number(source.precision))
      ? Number(source.precision)
      : Number.isFinite(Number(fallback?.precision))
        ? Number(fallback.precision)
        : 1,
  };
}

function normalizeMetric(metric, fallbackMetric, options = {}) {
  const { useFallback = true } = options;
  const source = metric || {};
  const fallback = fallbackMetric || {};
  const fallbackCompares = Array.isArray(fallback.compares) ? fallback.compares : [];
  const rawCompares = Array.isArray(source.compares) && source.compares.length
    ? source.compares
    : (useFallback ? fallbackCompares : []);

  return {
    key: source.key ?? fallback.key ?? '',
    label: source.label ?? fallback.label ?? '',
    value: toMetricValue(
      isPresent(source.value) ? source.value : (useFallback ? fallback.value : PLACEHOLDER),
      0,
    ),
    unit: source.unit ?? fallback.unit ?? '',
    theme: source.theme ?? fallback.theme ?? 'blue',
    icon: source.icon ?? fallback.icon ?? '',
    compares: rawCompares.map((item, index) =>
      normalizeCompare(
        item,
        fallbackCompares[index] || fallbackCompares[0] || {},
        { useFallback },
      ),
    ),
  };
}

function normalizeChartBars(chart = {}, fallbackLabels = NIGHTTIME_LEAKAGE_X_AXIS_LABELS) {
  const bars = Array.isArray(chart.bars) && chart.bars.length
    ? chart.bars
    : NIGHTTIME_LEAKAGE_DEFAULT_CHART_BARS;

  return bars.map((item, index) => ({
    name: item?.name ?? fallbackLabels[index] ?? '',
    line: toSafeNumber(
      item?.line,
      toSafeNumber(NIGHTTIME_LEAKAGE_DEFAULT_CHART_BARS[index]?.line, 0),
    ),
  }));
}

function normalizeSeries(series = []) {
  return Array.isArray(series)
    ? series.map((item) => toSafeNumber(item, 0))
    : [];
}

function formatTrendLabel(value) {
  if (!isPresent(value)) {
    return '';
  }

  const current = dayjs(value);
  if (!current.isValid()) {
    return String(value);
  }

  if (/^\d{4}-\d{2}$/.test(String(value))) {
    return current.format('MM');
  }

  return current.format('DD');
}

function buildMetric(label, value, yearRatio, chainRatio, theme, icon) {
  return {
    label,
    value: isPresent(value) ? value : PLACEHOLDER,
    unit: 'm³/h',
    theme,
    icon,
    compares: [
      {
        key: `${theme}-yoy`,
        type: 'tongbi',
        label: '同比',
        value: toCompareValue(yearRatio),
        trend: resolveCompareTrend(yearRatio),
        unit: '%',
        precision: 1,
      },
      {
        key: `${theme}-mom`,
        type: 'huanbi',
        label: '环比',
        value: toCompareValue(chainRatio),
        trend: resolveCompareTrend(chainRatio),
        unit: '%',
        precision: 1,
      },
    ],
  };
}

export function resolveNighttimeLeakageChartTitle(partitionName, chartTitle) {
  if (isPresent(chartTitle)) {
    return String(chartTitle);
  }

  if (isPresent(partitionName)) {
    return `${String(partitionName)}夜间最小流量趋势`;
  }

  return NIGHTTIME_LEAKAGE_CHART_TITLE;
}

export function normalizeNighttimeLeakageTimeType(timeType) {
  return VALID_TIME_TYPES.includes(timeType) ? timeType : 'month';
}

export function buildNighttimeLeakageDateRange(params = {}) {
  const { startDate, endDate, timeType, timeValue } = params;

  if (startDate && endDate) {
    return {
      startDate: dayjs(startDate).format('YYYY-MM-DD'),
      endDate: dayjs(endDate).format('YYYY-MM-DD'),
    };
  }

  if (!timeValue) {
    return null;
  }

  const normalizedTimeType = normalizeNighttimeLeakageTimeType(timeType);
  const current = dayjs(timeValue);

  if (!current.isValid()) {
    return null;
  }

  return {
    startDate: current.startOf(normalizedTimeType).format('YYYY-MM-DD'),
    endDate: current.endOf(normalizedTimeType).format('YYYY-MM-DD'),
  };
}

export function buildNighttimeLeakageSummaryParams(params = {}) {
  const range = buildNighttimeLeakageDateRange(params);
  const partitionAreaId =
    params.partitionAreaId ?? params.partitionId ?? params.partitionInfo?.id;

  if (!range || !isPresent(partitionAreaId)) {
    return null;
  }

  const normalizedTimeType = normalizeNighttimeLeakageTimeType(params.timeType);

  return {
    startDate: range.startDate,
    endDate: range.endDate,
    partitionAreaId,
    collectFrequency: normalizedTimeType,
    needTb: true,
    needHb: true,
  };
}

export function buildNighttimeLeakageTrendParams(params = {}) {
  const range = buildNighttimeLeakageDateRange(params);
  const partitionAreaId =
    params.partitionAreaId ?? params.partitionId ?? params.partitionInfo?.id;

  if (!range || !isPresent(partitionAreaId)) {
    return null;
  }

  const normalizedTimeType = normalizeNighttimeLeakageTimeType(params.timeType);

  return {
    startDate: range.startDate,
    endDate: range.endDate,
    partitionAreaId,
    collectFrequency: normalizedTimeType === 'year' ? 'month' : 'day',
    needTb: true,
    needHb: true,
  };
}

export function buildNighttimeLeakageLinePoints(
  series = [],
  options = {},
) {
  const {
    width = NIGHTTIME_LEAKAGE_LINE_CANVAS_WIDTH,
    height = NIGHTTIME_LEAKAGE_LINE_CANVAS_HEIGHT,
    maxValue = NIGHTTIME_LEAKAGE_LEFT_AXIS_TICKS[0],
    paddingX = 3,
    paddingY = 3,
  } = options;

  const values = normalizeSeries(series);
  if (!values.length) {
    return [];
  }

  const usableWidth = Math.max(width - paddingX * 2, 0);
  const usableHeight = Math.max(height - paddingY * 2, 0);
  const safeMaxValue = Number(maxValue) > 0 ? Number(maxValue) : 1;

  return values.map((value, index) => {
    const ratio = values.length === 1 ? 0 : index / (values.length - 1);
    return {
      x: Number((paddingX + usableWidth * ratio).toFixed(2)),
      y: Number((paddingY + ((safeMaxValue - value) / safeMaxValue) * usableHeight).toFixed(2)),
    };
  });
}

export function buildNighttimeLeakageViewModelFromApi(payload = {}) {
  const {
    summary = {},
    trend = [],
    title,
    subTitle,
    partitionName,
    chartTitle,
  } = payload;
  const trendRows = Array.isArray(trend) ? trend : [];
  const xAxisLabels = trendRows.length
    ? trendRows.map((item) => formatTrendLabel(item?.time))
    : NIGHTTIME_LEAKAGE_X_AXIS_LABELS;
  const currentSeries = trendRows.map((item) =>
    toSafeNumber(item?.minNightValue, 0),
  );
  const lastYearSeries = trendRows.map((item) =>
    toSafeNumber(item?.tbMinNightValue, 0),
  );
  const axisMax = resolveAxisMax([...currentSeries, ...lastYearSeries]);
  const leftAxisTicks = buildAxisTicks(axisMax);
  const rightAxisTicks = buildRightAxisTicks(leftAxisTicks);

  return {
    title: title ?? NIGHTTIME_LEAKAGE_TITLE,
    subTitle: subTitle ?? NIGHTTIME_LEAKAGE_SUB_TITLE,
    chartTitle: resolveNighttimeLeakageChartTitle(partitionName, chartTitle),
    leftAxisTicks,
    rightAxisTicks,
    xAxisLabels,
    legend: NIGHTTIME_LEAKAGE_LEGEND,
    metrics: [
      buildMetric(
        '夜间最小流量',
        summary?.avgMinNightValue,
        summary?.avgMinNightValueTb,
        summary?.avgMinNightValueHb,
        'cyan',
        'yjzxll',
      ),
      buildMetric(
        '夜间累计用水量',
        summary?.nightCumulativeFlowValue,
        summary?.nightCumulativeFlowValueTb,
        summary?.nightCumulativeFlowValueHb,
        'blue',
        'yjsysl',
      ),
      buildMetric(
        '夜间合理用水量',
        summary?.nightReasonableFlowValue,
        summary?.nightReasonableFlowValueTb,
        summary?.nightReasonableFlowValueHb,
        'green',
        'yjhlysl',
      ),
    ],
    chart: {
      bars: xAxisLabels.map((label, index) => ({
        name: label,
        line: currentSeries[index] ?? 0,
      })),
      currentSeries,
      lastYearSeries,
      useDynamicLines: currentSeries.length > 0 && lastYearSeries.length > 0,
      hideStaticLines: true,
      currentLinePoints: NIGHTTIME_LEAKAGE_CURRENT_LINE_POINTS,
      lastYearLinePoints: NIGHTTIME_LEAKAGE_LAST_YEAR_LINE_POINTS,
    },
  };
}

export const NIGHTTIME_LEAKAGE_LOADING_TEXT = '加载中...';
export const NIGHTTIME_LEAKAGE_EMPTY_TEXT = '暂无夜间漏损数据';

export function hasNighttimeLeakageChartData(payload = {}) {
  return Array.isArray(payload?.trend) && payload.trend.length > 0;
}

export function hasNighttimeLeakageApiData(payload = {}) {
  const { summary = {}, trend = [] } = payload;
  const trendRows = Array.isArray(trend) ? trend : [];

  if (trendRows.length > 0) {
    return true;
  }

  return [
    'avgMinNightValue',
    'nightCumulativeFlowValue',
    'nightReasonableFlowValue',
  ].some((key) => isPresent(summary?.[key]));
}

export function normalizeNighttimeLeakageModel(model = {}, options = {}) {
  const { useStaticFallback = true } = options;
  const metrics = useStaticFallback
    ? NIGHTTIME_LEAKAGE_DEFAULT_METRICS.map((item, index) =>
        normalizeMetric(
          Array.isArray(model.metrics) ? model.metrics[index] : null,
          item,
          { useFallback: true },
        ),
      )
    : (Array.isArray(model.metrics) && model.metrics.length
      ? model.metrics.map((item, index) =>
          normalizeMetric(
            item,
            NIGHTTIME_LEAKAGE_DEFAULT_METRICS[index] || {},
            { useFallback: false },
          ),
        )
      : []);

  const chart = model.chart || {};
  const xAxisLabels = Array.isArray(model.xAxisLabels) && model.xAxisLabels.length
    ? model.xAxisLabels.map((item) => `${item ?? ''}`)
    : (useStaticFallback ? NIGHTTIME_LEAKAGE_X_AXIS_LABELS : []);
  const leftAxisTicks =
    Array.isArray(model.leftAxisTicks) && model.leftAxisTicks.length
      ? model.leftAxisTicks.map((item) => toSafeNumber(item, 0))
      : (useStaticFallback ? NIGHTTIME_LEAKAGE_LEFT_AXIS_TICKS : [0]);

  return {
    title: model.title ?? NIGHTTIME_LEAKAGE_TITLE,
    subTitle: model.subTitle ?? NIGHTTIME_LEAKAGE_SUB_TITLE,
    chartTitle: resolveNighttimeLeakageChartTitle(model.partitionName, model.chartTitle),
    leftAxisTicks,
    rightAxisTicks:
      Array.isArray(model.rightAxisTicks) && model.rightAxisTicks.length
        ? model.rightAxisTicks.map((item) => toSafeNumber(item, 0))
        : (useStaticFallback ? NIGHTTIME_LEAKAGE_RIGHT_AXIS_TICKS : [0]),
    xAxisLabels,
    legend:
      Array.isArray(model.legend) && model.legend.length
        ? model.legend.map((item, index) => ({
            key: item?.key ?? NIGHTTIME_LEAKAGE_LEGEND[index]?.key ?? `${index}`,
            label: item?.label ?? NIGHTTIME_LEAKAGE_LEGEND[index]?.label ?? '',
            color: item?.color ?? NIGHTTIME_LEAKAGE_LEGEND[index]?.color ?? '#FFFFFF',
          }))
        : (useStaticFallback ? NIGHTTIME_LEAKAGE_LEGEND : []),
    metrics,
    chart: {
      bars: normalizeChartBars(chart, xAxisLabels),
      currentSeries: normalizeSeries(chart.currentSeries),
      lastYearSeries: normalizeSeries(chart.lastYearSeries),
      useDynamicLines: Boolean(chart.useDynamicLines),
      hideStaticLines: Boolean(chart.hideStaticLines),
      currentLinePoints:
        Array.isArray(chart.currentLinePoints) && chart.currentLinePoints.length
          ? chart.currentLinePoints
          : NIGHTTIME_LEAKAGE_CURRENT_LINE_POINTS,
      lastYearLinePoints:
        Array.isArray(chart.lastYearLinePoints) && chart.lastYearLinePoints.length
          ? chart.lastYearLinePoints
          : NIGHTTIME_LEAKAGE_LAST_YEAR_LINE_POINTS,
      yAxisMax: Number.isFinite(Number(chart.yAxisMax))
        ? Number(chart.yAxisMax)
        : leftAxisTicks[0] || NIGHTTIME_LEAKAGE_LEFT_AXIS_TICKS[0],
    },
  };
}

export function toNighttimeLeakageBarLineChartData(model = {}) {
  const normalizedModel = normalizeNighttimeLeakageModel(model);
  const chartBars = normalizedModel.chart.bars;
  const currentSeries = normalizedModel.chart.currentSeries;

  return chartBars.map((item, index) => ({
    name: normalizedModel.xAxisLabels[index] ?? item.name ?? '',
    bar1: 0,
    bar2: 0,
    line: currentSeries[index] ?? toSafeNumber(item.line, 0),
  }));
}

export function toNighttimeLeakageLineChartData(model = {}) {
  const normalizedModel = normalizeNighttimeLeakageModel(model);
  const xAxisLabels = normalizedModel.xAxisLabels;
  const currentSeries = normalizedModel.chart.currentSeries;
  const lastYearSeries = normalizedModel.chart.lastYearSeries;

  return [
    xAxisLabels.map((name, index) => ({
      name,
      value: currentSeries[index] ?? 0,
    })),
    xAxisLabels.map((name, index) => ({
      name,
      value: lastYearSeries[index] ?? 0,
    })),
  ];
}

export function getNighttimeLeakageChartConfig(model = {}) {
  const normalizedModel = normalizeNighttimeLeakageModel(model);

  return {
    data: toNighttimeLeakageBarLineChartData(normalizedModel),
    legend: ['', '', ''],
    yAxisName: '',
    unit: '',
    barColors: [HIDDEN_BAR_COLOR, HIDDEN_BAR_COLOR],
    lineColor: HIDDEN_BAR_COLOR,
    yAxisMax:
      normalizedModel.leftAxisTicks[0] || NIGHTTIME_LEAKAGE_LEFT_AXIS_TICKS[0],
    yAxisMin: 0,
    splitNumber: 4,
    barWidth: 12,
    lineWidth: 0,
    smooth: false,
    showLegend: false,
    gridLeft: 8,
    gridRight: 20,
    gridTop: 6,
    gridBottom: 4,
  };
}
