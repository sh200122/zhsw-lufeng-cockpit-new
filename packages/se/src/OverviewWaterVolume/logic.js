import dayjs from 'dayjs';

export const PLACEHOLDER = '-';

export const OVERVIEW_WATER_VOLUME_TABS = [
  { key: 'trend', label: '水量趋势分析' },
  { key: 'forecast', label: '水量预测' },
];

const METRIC_LAYOUTS = [
  {
    key: 'center-top',
    title: '今日取水量',
    unitField: 'inTotalUnit',
    valueField: 'todayIntakeVolume',
    frameLeft: 164,
    frameTop: 0,
    frameWidth: 72,
    height: 62,
    valueTop: 0,
    textTop: 32,
    textHeight: 30,
    valueCenterX: 36,
    titleWidth: 72,
    titleOffsetX: 0,
    titleTop: 0,
    unitWidth: 72,
    unitOffsetX: 0,
    unitTop: 16,
  },
  {
    key: 'left',
    title: '昨日同期供水量',
    unitField: 'outTotalUnit',
    valueField: 'yesterdaySamePeriodSupply',
    frameLeft: 39,
    frameTop: 49,
    frameWidth: 72,
    height: 58,
    valueTop: 0,
    textTop: 28,
    textHeight: 30,
    valueCenterX: 36,
    titleWidth: 101,
    titleOffsetX: -14.5,
    titleTop: 0,
    unitWidth: 72,
    unitOffsetX: 0,
    unitTop: 16,
  },
  {
    key: 'right',
    title: '今日供水量',
    unitField: 'outTotalUnit',
    valueField: 'todaySupplyVolume',
    frameLeft: 287,
    frameTop: 49,
    frameWidth: 72,
    height: 58,
    valueTop: 0,
    textTop: 28,
    textHeight: 30,
    valueCenterX: 36,
    titleWidth: 72,
    titleOffsetX: 0,
    titleTop: 0,
    unitWidth: 72,
    unitOffsetX: 0,
    unitTop: 16,
  },
  {
    key: 'center-bottom',
    title: '近30天日均供水量',
    unitField: 'outTotalUnit',
    valueField: 'averageDailySupply30Days',
    frameLeft: 164,
    frameTop: 99,
    frameWidth: 72,
    height: 58,
    valueTop: 0,
    textTop: 28,
    textHeight: 30,
    valueCenterX: 36,
    titleWidth: 116,
    titleOffsetX: -22,
    titleTop: 0,
    unitWidth: 72,
    unitOffsetX: 0,
    unitTop: 16,
  },
];

export const OVERVIEW_WATER_VOLUME_FORECAST_SERIES = [
  { name: '2025-01-01', value: 92 },
  { name: '2025-04-01', value: 76 },
  { name: '2025-07-01', value: 128 },
  { name: '2025-10-01', value: 54 },
  { name: '2026-01-01', value: 96 },
  { name: '2026-04-01', value: 48 },
];

function toFiniteNumber(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

function toArray(data) {
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.rows)) {
    return data.rows;
  }

  if (Array.isArray(data?.list)) {
    return data.list;
  }

  if (Array.isArray(data?.data)) {
    return data.data;
  }

  if (Array.isArray(data?.factorValues)) {
    return data.factorValues;
  }

  return [];
}

function formatMetricValue(value) {
  const num = toFiniteNumber(value);
  return num === null ? PLACEHOLDER : num.toFixed(2);
}

function formatMetricUnit(value) {
  if (value === null || value === undefined || value === '') {
    return '（万吨）';
  }

  return `（${String(value)}）`;
}

function resolveMiddleTrendPointName(item) {
  const rawTime =
    item?.timeDesc ??
    item?.statisticsTime ??
    item?.collectTime ??
    item?.monitorTime ??
    item?.createTime ??
    item?.dateTime ??
    item?.time ??
    item?.name;

  if (!rawTime) {
    return '';
  }

  const parsed = dayjs(rawTime);
  if (parsed.isValid()) {
    return parsed.format('HH:mm');
  }

  const text = String(rawTime);
  const matched = text.match(/(\d{2}:\d{2})/);
  return matched?.[1] || text;
}

function resolveBoardTrendPointName(item, picker) {
  const rawTime =
    item?.statisticsTime ??
    item?.timeDesc ??
    item?.collectTime ??
    item?.monitorTime ??
    item?.createTime ??
    item?.dateTime ??
    item?.time ??
    item?.name;

  if (!rawTime) {
    return '';
  }

  const parsed = dayjs(rawTime);
  if (parsed.isValid()) {
    return picker === 'day' ? parsed.format('HH:mm') : parsed.format('MM-DD');
  }

  const text = String(rawTime);
  if (picker === 'day') {
    const timeMatched = text.match(/(\d{2}:\d{2})/);
    return timeMatched?.[1] || text;
  }

  const dayMatched = text.match(/(\d{2}-\d{2})/);
  return dayMatched?.[1] || text;
}

function resolveBoardTrendNameFromKey(key, picker) {
  if (!key) {
    return '';
  }

  const parsed = dayjs(String(key));
  if (parsed.isValid()) {
    return picker === 'month' ? parsed.format('YYYY-MM-DD') : parsed.format('YYYY-MM');
  }

  const text = String(key);
  if (picker === 'month') {
    const fullDateMatched = text.match(/(\d{4}-\d{2}-\d{2})/);
    return fullDateMatched?.[1] || text;
  }

  const yearMonthMatched = text.match(/(\d{4}-\d{2})/);
  if (yearMonthMatched?.[1]) {
    return yearMonthMatched[1];
  }

  return text;
}

function resolvePredictionNameFromKey(key) {
  if (!key) {
    return '';
  }

  const parsed = dayjs(String(key));
  if (parsed.isValid()) {
    return parsed.format('YYYY-MM-DD');
  }

  const text = String(key);
  const fullDateMatched = text.match(/(\d{4}-\d{2}-\d{2})/);
  if (fullDateMatched?.[1]) {
    return fullDateMatched[1];
  }

  const yearMonthMatched = text.match(/(\d{4}-\d{2})/);
  if (yearMonthMatched?.[1]) {
    return `${yearMonthMatched[1]}-01`;
  }

  return text;
}

function resolveGenericTrendValue(item) {
  return (
    toFiniteNumber(item?.value) ??
    toFiniteNumber(item?.monitorValue) ??
    toFiniteNumber(item?.factorValue) ??
    toFiniteNumber(item?.avgValue) ??
    toFiniteNumber(item?.formatValue) ??
    toFiniteNumber(item?.waterVolume) ??
    null
  );
}

function computeTrendYAxisMax(series = [], capacityValue) {
  const seriesMax = series.flat().reduce((acc, item) => {
    const value = toFiniteNumber(item?.value);
    return value !== null && value > acc ? value : acc;
  }, 0);

  const capacityMax = toFiniteNumber(capacityValue) || 0;
  const max = Math.max(seriesMax, capacityMax);

  if (!max) {
    return 100;
  }

  return Math.ceil((max * 1.1) / 10) * 10;
}

function alignMiddleTrendSeries(seriesList = []) {
  const axisNames = [];
  const nameSet = new Set();

  seriesList.forEach((series) => {
    series.forEach((point) => {
      if (!point?.name || nameSet.has(point.name)) {
        return;
      }

      nameSet.add(point.name);
      axisNames.push(point.name);
    });
  });

  const sortedAxisNames = axisNames.sort((a, b) => a.localeCompare(b));

  return seriesList.map((series) => {
    const pointMap = new Map(series.map((point) => [point.name, point.value]));

    return sortedAxisNames.map((name) => ({
      name,
      value: pointMap.has(name) ? pointMap.get(name) : null,
    }));
  });
}

export function getOverviewWaterVolumeTrendQueryParams({ picker = 'year', date } = {}) {
  const current = dayjs(date || dayjs());

  if (picker === 'day') {
    return {
      waterPlantFacilityIds: [],
      startDate: current.startOf('day').format('YYYY-MM-DD HH:mm:ss'),
      endDate: current.endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    };
  }

  if (picker === 'month') {
    return {
      waterPlantFacilityIds: [],
      startDate: current.startOf('month').format('YYYY-MM-DD HH:mm:ss'),
      endDate: current.endOf('month').format('YYYY-MM-DD HH:mm:ss'),
    };
  }

  return {
    waterPlantFacilityIds: [],
    startDate: current.startOf('year').format('YYYY-MM-DD HH:mm:ss'),
    endDate: current.endOf('year').format('YYYY-MM-DD HH:mm:ss'),
  };
}

export function getOverviewWaterVolumePredictionQueryParams(now = dayjs()) {
  const current = dayjs(now);

  return {
    waterPlantFacilityIds: [],
    startDate: current.subtract(20, 'day').format('YYYY-MM-DD HH:mm:ss'),
    endDate: current.add(7, 'day').format('YYYY-MM-DD HH:mm:ss'),
  };
}

export function buildOverviewWaterVolumeMetrics(data = {}) {
  return METRIC_LAYOUTS.map((item) => ({
    ...item,
    value: formatMetricValue(data?.[item.valueField]),
    unit: formatMetricUnit(data?.[item.unitField]),
  }));
}

export function buildOverviewWaterVolumeRealtimeTrendData({
  yesterdayData,
  todayData,
} = {}) {
  const yesterdayRows = toArray(yesterdayData);
  const todayRows = toArray(todayData);

  const yesterdaySeries = yesterdayRows
    .map((item) => ({
      name: resolveMiddleTrendPointName(item),
      value: resolveGenericTrendValue(item),
    }))
    .filter((item) => item.name);

  const todaySeries = todayRows
    .map((item) => ({
      name: resolveMiddleTrendPointName(item),
      value: resolveGenericTrendValue(item),
    }))
    .filter((item) => item.name);

  const hasRemoteData = yesterdaySeries.length > 0 || todaySeries.length > 0;
  const data = hasRemoteData
    ? alignMiddleTrendSeries([yesterdaySeries, todaySeries])
    : [];

  return {
    data,
    unit:
      todayData?.unit ||
      yesterdayData?.unit ||
      todayRows.find((item) => item?.unit)?.unit ||
      yesterdayRows.find((item) => item?.unit)?.unit ||
      '万吨',
    yAxisMax: data.length > 0 ? computeTrendYAxisMax(data) : null,
  };
}

export function buildOverviewWaterVolumeBoardTrendData(data = {}, picker = 'year') {
  const rows = toArray(data);
  const trendMap =
    data?.trend && !Array.isArray(data.trend) && typeof data.trend === 'object'
      ? data.trend
      : null;

  const series = trendMap
    ? Object.entries(trendMap)
        .map(([key, value]) => ({
          name: resolveBoardTrendNameFromKey(key, picker),
          value: toFiniteNumber(value),
        }))
        .filter((item) => item.name)
    : (Array.isArray(data?.trend) ? data.trend : rows)
        .map((item) => ({
          name: resolveBoardTrendPointName(item, picker),
          value:
            toFiniteNumber(item?.trend) ??
            toFiniteNumber(item?.value) ??
            resolveGenericTrendValue(item),
        }))
        .filter((item) => item.name);

  const normalizedSeries = series.length > 0 ? [series] : [];
  const dailySupplyCapacity =
    toFiniteNumber(data?.dailySupplyCapacity) ??
    toFiniteNumber(rows[0]?.dailySupplyCapacity) ??
    null;

  return {
    data: normalizedSeries,
    unit: data?.unit || rows.find((item) => item?.unit)?.unit || '万吨',
    capacityValue: dailySupplyCapacity,
    yAxisMax:
      normalizedSeries.length > 0
        ? computeTrendYAxisMax(normalizedSeries, dailySupplyCapacity)
        : null,
  };
}

export function buildOverviewWaterVolumePredictionData(data = {}) {
  const rows = toArray(data);
  const predictionMap =
    data?.trend && !Array.isArray(data.trend) && typeof data.trend === 'object'
      ? data.trend
      : data?.prediction && !Array.isArray(data.prediction) && typeof data.prediction === 'object'
        ? data.prediction
        : null;

  const series = predictionMap
    ? Object.entries(predictionMap)
        .map(([key, value]) => ({
          name: resolvePredictionNameFromKey(key),
          value: toFiniteNumber(value),
        }))
        .filter((item) => item.name)
    : (Array.isArray(data?.trend) ? data.trend : rows)
        .map((item) => ({
          name: resolvePredictionNameFromKey(
            item?.statisticsTime ??
              item?.timeDesc ??
              item?.collectTime ??
              item?.monitorTime ??
              item?.createTime ??
              item?.dateTime ??
              item?.time ??
              item?.name,
          ),
          value:
            toFiniteNumber(item?.trend) ??
            toFiniteNumber(item?.prediction) ??
            toFiniteNumber(item?.value) ??
            resolveGenericTrendValue(item),
        }))
        .filter((item) => item.name);

  const normalizedSeries = series.length > 0 ? series : [];
  const dailySupplyCapacity =
    toFiniteNumber(data?.dailySupplyCapacity) ??
    toFiniteNumber(rows[0]?.dailySupplyCapacity) ??
    110;

  return {
    data: normalizedSeries,
    unit: data?.unit || data?.outTotalUnit || rows.find((item) => item?.unit)?.unit || '万吨',
    capacityValue: dailySupplyCapacity,
    yAxisMax:
      normalizedSeries.length > 0
        ? computeTrendYAxisMax([normalizedSeries], dailySupplyCapacity)
        : null,
  };
}

export const OVERVIEW_WATER_VOLUME_METRICS = buildOverviewWaterVolumeMetrics();

export function getOverviewWaterVolumeChartConfig({
  forecastConfig = {},
  realtimeTrendConfig = {},
  boardTrendConfig = {},
} = {}) {
  const middleTrendData = realtimeTrendConfig.data?.length
    ? realtimeTrendConfig.data
    : [];
  const boardTrendData = boardTrendConfig.data?.length
    ? boardTrendConfig.data
    : [];
  const forecastData = forecastConfig.data?.length
    ? forecastConfig.data
    : [];

  return {
    middleTrend: {
      chartType: 'line',
      title: '供水量趋势',
      unit: realtimeTrendConfig.unit || '万吨',
      legend: ['昨日供水量', '今日供水量'],
      data: middleTrendData,
      yAxisMax:
        middleTrendData.length > 0
          ? (realtimeTrendConfig.yAxisMax ?? computeTrendYAxisMax(middleTrendData))
          : null,
    },
    trend: {
      chartType: 'bar',
      title: '水量趋势分析',
      unit: boardTrendConfig.unit || '万吨',
      legend: ['取水量', '日供水能力'],
      data: boardTrendData,
      capacityValue: boardTrendConfig.capacityValue,
      yAxisMax:
        boardTrendData.length > 0
          ? (
              boardTrendConfig.yAxisMax ??
              computeTrendYAxisMax(boardTrendData, boardTrendConfig.capacityValue)
            )
          : null,
    },
    forecast: {
      chartType: 'bar',
      title: '水量预测',
      unit: forecastConfig.unit || '万吨',
      legend: ['取水量', '日供水能力'],
      data: forecastData,
      capacityValue: forecastConfig.capacityValue ?? 110,
      yAxisMax:
        forecastData.length > 0
          ? (
              forecastConfig.yAxisMax ??
              computeTrendYAxisMax([forecastData], forecastConfig.capacityValue ?? 110)
            )
          : null,
    },
  };
}
