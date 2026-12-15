import dayjs from 'dayjs';

export const OUTLET_PRESSURE_TREND_PERIOD_ITEMS = [
  { key: 'today', label: '今日' },
  { key: 'week', label: '近7日' },
  { key: 'custom', label: '自定义' },
];

export const OUTLET_PRESSURE_TREND_LEGEND = ['出水压力', '正常压力范围', '报警阈值'];

export const OUTLET_PRESSURE_TREND_DEFAULT_POINT_OPTIONS = [
  { key: 'w_pressure_out', label: '出水压力' },
];

export const OUTLET_PRESSURE_TREND_DEFAULT_DATA = [
  {
    name: '06-01',
    time: '2026-07-03 00:02:50',
    value: 21,
    rangeText: '12~34',
    alarmUpper: '37',
    alarmLower: '0.2',
  },
  {
    name: '06-02',
    time: '2026-07-03 00:18:00',
    value: 26,
    rangeText: '12~34',
    alarmUpper: '37',
    alarmLower: '0.2',
  },
  {
    name: '06-03',
    time: '2026-07-03 00:33:10',
    value: 27,
    rangeText: '12~34',
    alarmUpper: '37',
    alarmLower: '0.2',
  },
  {
    name: '06-04',
    time: '2026-07-03 00:48:25',
    value: 23,
    rangeText: '12~34',
    alarmUpper: '37',
    alarmLower: '0.2',
  },
  {
    name: '06-05',
    time: '2026-07-03 01:03:35',
    value: 35,
    rangeText: '12~34',
    alarmUpper: '37',
    alarmLower: '0.2',
  },
  {
    name: '06-06',
    time: '2026-07-03 01:18:50',
    value: 28,
    rangeText: '12~34',
    alarmUpper: '37',
    alarmLower: '0.2',
  },
  {
    name: '06-07',
    time: '2026-07-03 01:34:00',
    value: 29,
    rangeText: '12~34',
    alarmUpper: '37',
    alarmLower: '0.2',
  },
];

const OUTLET_PRESSURE_FACILITY_ID = '152484172605782028';

export function resolveOutletPressureFacilityId(facilityId) {
  if (facilityId != null && facilityId !== '') {
    return String(facilityId);
  }

  return OUTLET_PRESSURE_FACILITY_ID;
}

function toFiniteNumber(value, fallback = null) {
  if (value === null || value === undefined || value === '') {
    return fallback;
  }

  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : fallback;
}

function toDisplayText(value, fallback = '-') {
  if (value === null || value === undefined || value === '') {
    return fallback;
  }

  return String(value);
}

function resolveRangeParams(period = 'week', range, now = dayjs()) {
  const current = dayjs(now);

  if (period === 'today') {
    return {
      startTime: current.startOf('day').format('YYYY-MM-DD HH:mm:ss'),
      endTime: current.endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    };
  }

  if (period === 'custom' && Array.isArray(range) && range[0] && range[1]) {
    return {
      startTime: dayjs(range[0]).startOf('day').format('YYYY-MM-DD HH:mm:ss'),
      endTime: dayjs(range[1]).endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    };
  }

  return {
    startTime: current.subtract(6, 'day').startOf('day').format('YYYY-MM-DD HH:mm:ss'),
    endTime: current.endOf('day').format('YYYY-MM-DD HH:mm:ss'),
  };
}

function resolveRawPointTime(item) {
  return (
    item?.x ??
    item?.collectTime ??
    item?.monitorTime ??
    item?.statisticsTime ??
    item?.timeDesc ??
    item?.time ??
    item?.name
  );
}

function resolveRawPointValue(item) {
  return (
    toFiniteNumber(item?.yformat) ??
    toFiniteNumber(item?.y) ??
    toFiniteNumber(item?.value) ??
    toFiniteNumber(item?.monitorValue) ??
    toFiniteNumber(item?.factorValue) ??
    toFiniteNumber(item?.formatValue)
  );
}

function resolveChartLabel(rawTime, period = 'week', range) {
  if (!rawTime) {
    return '-';
  }

  const parsed = dayjs(rawTime);
  if (!parsed.isValid()) {
    return String(rawTime);
  }

  return parsed.format('YYYY-MM-DD HH:mm:ss');
}

export function shouldShowOutletPressureTrendRange(period) {
  return period === 'custom';
}

export function getOutletPressureTrendQueryParams(params = {}) {
  const {
    period = 'week',
    range,
    monitorItemCode = OUTLET_PRESSURE_TREND_DEFAULT_POINT_OPTIONS[0].key,
    facilityId,
    now = dayjs(),
  } = params;

  return {
    facilityIds: resolveOutletPressureFacilityId(facilityId),
    collectFrequency: 'realtime',
    monitorItemCode,
    ...resolveRangeParams(period, range, now),
  };
}

export function getOutletPressureTrendRangeConfigQueryParams(params = {}) {
  const {
    monitorItemCode = OUTLET_PRESSURE_TREND_DEFAULT_POINT_OPTIONS[0].key,
    facilityId,
  } = params;

  return {
    query: {
      page: 0,
      size: 10,
    },
    body: {
      facilityId: resolveOutletPressureFacilityId(facilityId),
      monitorItemCode,
    },
  };
}

function normalizeAlarmParams(firstDetail) {
  if (Array.isArray(firstDetail?.params)) {
    return firstDetail.params;
  }

  if (typeof firstDetail?.params === 'string') {
    try {
      const parsed = JSON.parse(firstDetail.params);
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch (error) {
      return [firstDetail.params];
    }
  }

  if (firstDetail?.params !== undefined && firstDetail?.params !== null) {
    return [firstDetail.params];
  }

  return [];
}

export function resolveOutletPressureAlarmThreshold(row) {
  const details = Array.isArray(row?.factorAlarmRuleDetails) ? row.factorAlarmRuleDetails : [];
  const firstDetail = details[0];
  const params = normalizeAlarmParams(firstDetail);
  const op = String(firstDetail?.op || '').trim();
  const firstValue = toFiniteNumber(params[0], null);
  const secondValue = toFiniteNumber(params[1], null);

  if (op === '>' || op === '>=') {
    return {
      alarmUpper: firstValue,
      alarmLower: null,
    };
  }

  if (op === '<' || op === '<=') {
    return {
      alarmUpper: null,
      alarmLower: firstValue,
    };
  }

  return {
    alarmUpper: firstValue,
    alarmLower: secondValue,
  };
}

export function normalizeOutletPressureTrendSeries(data, params = {}) {
  const { period = 'week', range } = params;
  const seriesList = Array.isArray(data) ? data : [];
  const grouped = new Map();
  let unit = 'MPa';
  let alarmUpper = null;
  let alarmLower = null;

  const firstSeries = seriesList[0];
  if (firstSeries?.unit) {
    unit = String(firstSeries.unit);
  }
  const threshold = resolveOutletPressureAlarmThreshold(firstSeries);
  alarmUpper = threshold.alarmUpper;
  alarmLower = threshold.alarmLower;

  seriesList.forEach((series) => {
    if (series?.unit) {
      unit = String(series.unit);
    }
    const values = Array.isArray(series?.values)
      ? series.values
      : Array.isArray(series?.data)
        ? series.data
        : Array.isArray(series)
          ? series
          : [];

    values.forEach((item) => {
      const rawTime = resolveRawPointTime(item);
      const value = resolveRawPointValue(item);

      if (!rawTime || value === null) {
        return;
      }

      const key = dayjs(rawTime).isValid()
        ? dayjs(rawTime).format('YYYY-MM-DD HH:mm:ss')
        : String(rawTime);

      grouped.set(key, {
        rawTime: key,
        name: resolveChartLabel(rawTime, period, range),
        value,
      });

      if (item?.unit) {
        unit = String(item.unit);
      }
    });
  });

  const points = Array.from(grouped.values()).sort((a, b) => a.rawTime.localeCompare(b.rawTime));

  return {
    points,
    unit,
    alarmUpper,
    alarmLower,
  };
}

export function resolveOutletPressureRangeConfig(rows = []) {
  const firstRow = Array.isArray(rows) ? rows[0] : null;

  return {
    rangeMin: toFiniteNumber(firstRow?.passRangeGe, null),
    rangeMax: toFiniteNumber(firstRow?.passRangeLe, null),
  };
}

export function buildOutletPressureTrendChartData(config = {}) {
  const {
    points = OUTLET_PRESSURE_TREND_DEFAULT_DATA,
    unit = 'MPa',
    rangeMin = null,
    rangeMax = null,
    alarmValue = null,
    alarmUpper = null,
    alarmLower = null,
    yAxisMin = 0,
    yAxisMax = null,
  } = config;

  const normalizedData = Array.isArray(points)
    ? points.map((item) => ({
        name: item?.name ?? '-',
        value: toFiniteNumber(item?.value, 0),
      }))
    : [];

  const resolvedRangeMin = toFiniteNumber(rangeMin, null);
  const resolvedRangeMax = toFiniteNumber(rangeMax, null);
  const resolvedAlarmUpper = toFiniteNumber(alarmUpper, null);
  const resolvedAlarmLower = toFiniteNumber(alarmLower, null);
  const resolvedAlarmValue =
    resolvedAlarmUpper ??
    resolvedAlarmLower ??
    toFiniteNumber(alarmValue, null);
  const resolvedYAxisMin = toFiniteNumber(yAxisMin, 0);
  const explicitYAxisMax = toFiniteNumber(yAxisMax, null);

  const candidates = normalizedData
    .map((item) => toFiniteNumber(item?.value, null))
    .filter((value) => value !== null);

  if (resolvedRangeMin !== null) {
    candidates.push(resolvedRangeMin);
  }

  if (resolvedRangeMax !== null) {
    candidates.push(resolvedRangeMax);
  }

  if (resolvedAlarmValue !== null) {
    candidates.push(resolvedAlarmValue);
  }

  const rawMax = candidates.length > 0 ? Math.max(...candidates) : 40;

  let resolvedYAxisMax = explicitYAxisMax;
  if (resolvedYAxisMax === null) {
    if (rawMax <= 1) {
      resolvedYAxisMax = Math.max(0.3, Math.ceil(rawMax * 12) / 10);
    } else if (rawMax <= 10) {
      resolvedYAxisMax = Math.ceil(rawMax * 1.2);
    } else {
      resolvedYAxisMax = Math.ceil((rawMax * 1.1) / 10) * 10;
    }
  }

  return {
    data: normalizedData,
    unit,
    rangeMin: resolvedRangeMin,
    rangeMax: resolvedRangeMax,
    alarmValue: resolvedAlarmValue,
    alarmUpper: resolvedAlarmUpper,
    alarmLower: resolvedAlarmLower,
    yAxisMin: resolvedYAxisMin,
    yAxisMax: resolvedYAxisMax,
  };
}

export function buildOutletPressureTrendTableData(config = {}) {
  const {
    points = OUTLET_PRESSURE_TREND_DEFAULT_DATA,
    rangeMin = null,
    rangeMax = null,
    alarmUpper = null,
    alarmLower = null,
  } = config;

  const rangeText =
    rangeMin != null && rangeMax != null
      ? `${rangeMin}~${rangeMax}`
      : rangeMin != null
        ? `>=${rangeMin}`
        : rangeMax != null
          ? `<=${rangeMax}`
          : '--';

  return Array.isArray(points)
    ? points.map((item, index) => ({
        key: item?.id || item?.time || item?.name || `row-${index}`,
        index: index + 1,
        time: toDisplayText(item?.time, item?.name ?? '-'),
        value: toDisplayText(item?.value),
        rangeText,
        alarmUpper: toDisplayText(alarmUpper),
        alarmLower: toDisplayText(alarmLower),
      }))
    : [];
}

export function buildOutletPressureTrendPointOptions(rows = []) {
  if (!Array.isArray(rows) || rows.length === 0) {
    return OUTLET_PRESSURE_TREND_DEFAULT_POINT_OPTIONS;
  }

  const optionMap = new Map();

  rows.forEach((item) => {
    if (item?.monitorTypeCode !== 'w_pressure') {
      return;
    }

    const key = item?.monitorItemCode;
    if (!key || optionMap.has(key)) {
      return;
    }

    optionMap.set(key, {
      key,
      label: toDisplayText(
        item?.monitorItemName || item?.factorName || item?.monitorTypeName || key,
        key,
      ),
    });
  });

  const options = Array.from(optionMap.values());
  return options.length > 0 ? options : OUTLET_PRESSURE_TREND_DEFAULT_POINT_OPTIONS;
}
