import dayjs from 'dayjs';

export const WATER_VOLUME_TREND_PERIOD_ITEMS = [
  { key: 'day', label: '近24小时' },
  { key: 'week', label: '近7天' },
  { key: 'month', label: '近30天' },
  { key: 'custom', label: '自定义' },
];

export const WATER_VOLUME_TREND_POINT_OPTIONS = [
  { key: 'w_wv_out_total', label: '出水量', color: '#16E4FF' },
  { key: 'w_wv_in_total', label: '进水量', color: '#7CFF3A' },
];

const WATER_VOLUME_TREND_FACILITY_ID = '152484172605782028';

function toFiniteNumber(value, fallback = null) {
  if (value === null || value === undefined || value === '') {
    return fallback;
  }

  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : fallback;
}

export function resolveWaterVolumeTrendFacilityId(facilityId) {
  if (facilityId != null && facilityId !== '') {
    return String(facilityId);
  }

  return WATER_VOLUME_TREND_FACILITY_ID;
}

export function shouldShowWaterVolumeTrendRange(period) {
  return period === 'custom';
}

function resolveRangeParams(period = 'week', range, now = dayjs()) {
  const current = dayjs(now);

  if (period === 'day') {
    return {
      startTime: current.subtract(24, 'hour').format('YYYY-MM-DD HH:mm:ss'),
      endTime: current.format('YYYY-MM-DD HH:mm:ss'),
    };
  }

  if (period === 'month') {
    return {
      startTime: current.subtract(29, 'day').startOf('day').format('YYYY-MM-DD HH:mm:ss'),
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

function resolveChartLabel(rawTime) {
  if (!rawTime) {
    return '-';
  }

  const parsed = dayjs(rawTime);
  if (!parsed.isValid()) {
    return String(rawTime);
  }

  return parsed.format('YYYY-MM-DD HH:mm:ss');
}

export function getWaterVolumeTrendQueryParams(params = {}) {
  const {
    period = 'week',
    range,
    monitorItemCode = WATER_VOLUME_TREND_POINT_OPTIONS[0].key,
    facilityId,
    now = dayjs(),
  } = params;

  return {
    facilityIds: resolveWaterVolumeTrendFacilityId(facilityId),
    collectFrequency: period === 'day' ? 'hour' : 'day',
    monitorItemCode,
    ...resolveRangeParams(period, range, now),
  };
}

export function normalizeWaterVolumeTrendSeries(data) {
  const seriesList = Array.isArray(data) ? data : [];
  const grouped = new Map();
  let unit = '';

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
        name: resolveChartLabel(rawTime),
        value,
      });

      if (item?.unit) {
        unit = String(item.unit);
      }
    });
  });

  return {
    points: Array.from(grouped.values()).sort((a, b) => a.rawTime.localeCompare(b.rawTime)),
    unit,
  };
}

export function buildWaterVolumeTrendChartData(config = {}) {
  const { points = [], unit = '', yAxisMin = 0, yAxisMax = null } = config;

  const normalizedData = Array.isArray(points)
    ? points.map((item) => ({
        name: item?.name ?? '-',
        value: toFiniteNumber(item?.value, 0),
      }))
    : [];

  const explicitYAxisMax = toFiniteNumber(yAxisMax, null);
  const candidates = normalizedData
    .map((item) => toFiniteNumber(item?.value, null))
    .filter((value) => value !== null);
  const rawMax = candidates.length > 0 ? Math.max(...candidates) : 0;

  let resolvedYAxisMax = explicitYAxisMax;
  if (resolvedYAxisMax === null) {
    if (rawMax <= 1) {
      resolvedYAxisMax = Math.max(1, Math.ceil(rawMax * 12) / 10);
    } else if (rawMax <= 10) {
      resolvedYAxisMax = Math.ceil(rawMax * 1.2);
    } else {
      resolvedYAxisMax = Math.ceil((rawMax * 1.1) / 10) * 10;
    }
  }

  return {
    data: normalizedData,
    unit,
    yAxisMin: toFiniteNumber(yAxisMin, 0),
    yAxisMax: resolvedYAxisMax,
  };
}
