import dayjs from 'dayjs';

export const USER_WATER_USAGE_TRENDS_TITLE = '用户用水趋势';
export const USER_WATER_USAGE_TRENDS_CHART_COLORS = [
  '#249AF8',
  '#1FC678',
  '#FFB737',
  '#FD6865',
  '#7A8CFF',
  '#A56EFF',
];

export function getDefaultUserWaterUsageTrendsRange(now = dayjs()) {
  const current = dayjs(now);

  return [
    current.subtract(11, 'month').startOf('month'),
    current.endOf('month'),
  ];
}

export function formatUserWaterUsageTrendsRange(range) {
  if (!Array.isArray(range) || !range[0] || !range[1]) {
    return '';
  }

  const start = dayjs(range[0]);
  const end = dayjs(range[1]);

  if (!start.isValid() || !end.isValid()) {
    return '';
  }

  return `${start.format('YYYY-MM')} ~${end.format('YYYY-MM')}`;
}

export function buildUserWaterUsageTrendsRequestBody(range) {
  const [start, end] = Array.isArray(range) ? range : [];
  const startDay = dayjs(start);
  const endDay = dayjs(end);
  const resolvedRange =
    startDay.isValid() && endDay.isValid()
      ? [startDay, endDay]
      : getDefaultUserWaterUsageTrendsRange();

  return {
    startTime: resolvedRange[0].startOf('month').format('YYYY-MM-DD HH:mm:ss'),
    endTime: resolvedRange[1].endOf('month').format('YYYY-MM-DD HH:mm:ss'),
  };
}

function toMonthList(range) {
  const [start, end] = Array.isArray(range) ? range : [];
  const startDay = dayjs(start);
  const endDay = dayjs(end);
  const resolvedRange =
    startDay.isValid() && endDay.isValid()
      ? [startDay.startOf('month'), endDay.startOf('month')]
      : getDefaultUserWaterUsageTrendsRange().map((item) =>
          item.startOf('month'),
        );

  const months = [];
  let cursor = resolvedRange[0];

  while (
    cursor.isBefore(resolvedRange[1]) ||
    cursor.isSame(resolvedRange[1], 'month')
  ) {
    months.push(cursor.format('YYYY-MM'));
    cursor = cursor.add(1, 'month');
  }

  return months;
}

function buildXAxisLabels(months = []) {
  if (months.length <= 7) {
    return [...months];
  }

  const lastIndex = months.length - 1;

  return months.map((month, index) => {
    if (index === 0 || index === lastIndex || index % 2 === 0) {
      return month;
    }

    return '';
  });
}

function toNumber(value) {
  if (value === null || value === undefined || value === '') {
    return 0;
  }

  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

function buildLegendItems(typeOrder = []) {
  return typeOrder.map((item, index) => ({
    key: item.userType || String(index),
    label: item.userTypeStr || item.userType || '-',
    color:
      USER_WATER_USAGE_TRENDS_CHART_COLORS[
        index % USER_WATER_USAGE_TRENDS_CHART_COLORS.length
      ],
  }));
}

function buildSeriesMap(rows = [], typeOrder = [], months = []) {
  const matrix = new Map();

  typeOrder.forEach((item) => {
    matrix.set(item.userType, new Map());
  });

  rows.forEach((item) => {
    const month = item?.month;
    const userType = item?.userType;

    if (!month || !userType || !matrix.has(userType)) {
      return;
    }

    matrix.get(userType).set(
      month,
      toNumber(item?.meter_reading_water ?? item?.meterReadingWater),
    );
  });

  return typeOrder.map((item) =>
    months.map((month) => ({
      name: month,
      value: matrix.get(item.userType)?.get(month) ?? 0,
    })),
  );
}

function getNiceStep(value) {
  if (value <= 0) {
    return 1;
  }

  const exponent = Math.floor(Math.log10(value));
  const base = 10 ** exponent;
  const scaled = value / base;

  if (scaled <= 1) {
    return 1 * base;
  }
  if (scaled <= 2) {
    return 2 * base;
  }
  if (scaled <= 5) {
    return 5 * base;
  }

  return 10 * base;
}

function resolveYAxisScale(series = []) {
  const values = series.flat().map((item) => toNumber(item?.value));
  const maxValue = values.length > 0 ? Math.max(...values) : 0;

  if (maxValue <= 0) {
    return {
      min: 0,
      max: 4,
    };
  }

  const step = getNiceStep(maxValue / 4);

  return {
    min: 0,
    max: step * 4,
  };
}

export function normalizeUserWaterUsageTrendsRows(rawData) {
  return Array.isArray(rawData)
    ? rawData.filter((item) => item && item.month && item.userType)
    : [];
}

export function buildUserWaterUsageTrendsData(options = {}) {
  const {
    title = USER_WATER_USAGE_TRENDS_TITLE,
    range = getDefaultUserWaterUsageTrendsRange(),
    rows = [],
  } = options;

  const normalizedRows = normalizeUserWaterUsageTrendsRows(rows);
  const months = toMonthList(range);
  const xAxisLabels = buildXAxisLabels(months);

  const typeOrder = [];
  normalizedRows.forEach((item) => {
    if (!typeOrder.some((current) => current.userType === item.userType)) {
      typeOrder.push({
        userType: item.userType,
        userTypeStr: item.userTypeStr || item.userType,
      });
    }
  });

  const legends = buildLegendItems(typeOrder);
  const series = buildSeriesMap(normalizedRows, typeOrder, months);
  const yAxisScale = resolveYAxisScale(series);
  const totalReliefWater = normalizedRows.reduce(
    (acc, item) => acc + toNumber(item.reliefWater),
    0,
  );

  return {
    title,
    range,
    rangeText: formatUserWaterUsageTrendsRange(range),
    legends,
    yAxisMin: yAxisScale.min,
    yAxisMax: yAxisScale.max,
    xAxis: months,
    xAxisLabels,
    chartData: series,
    hasData: normalizedRows.length > 0 && legends.length > 0,
    reduction: {
      label: '困难群体累计减免水量',
      value:
        normalizedRows.length > 0
          ? String(Number(totalReliefWater.toFixed(2)).toFixed(0))
          : null,
      unit: '吨',
      digitCount: 5,
    },
  };
}
