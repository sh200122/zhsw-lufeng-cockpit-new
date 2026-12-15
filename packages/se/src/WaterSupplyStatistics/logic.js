import dayjs from 'dayjs';

const PLACEHOLDER = '-';

function toFiniteNumber(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

function formatTrendLabel(value, period = 'day') {
  const text = String(value || '');

  if (text.length >= 10 && text[4] === '-' && text[7] === '-') {
    if (period === 'month') {
      return text.slice(0, 7);
    }

    return text.slice(5, 10);
  }

  const date = new Date(text);
  if (Number.isNaN(date.getTime())) {
    return text;
  }

  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}-${day}`;
}

function normalizeTrendKey(value, period = 'day') {
  const parsed = dayjs(value);
  if (!parsed.isValid()) {
    return String(value || '');
  }

  if (period === 'month') {
    return parsed.startOf('month').format('YYYY-MM-01 00:00:00');
  }

  return parsed.startOf('day').format('YYYY-MM-DD 00:00:00');
}

function buildNaturalTrendAxis(period = 'day', now = dayjs()) {
  const current = dayjs(now);

  if (period === 'month') {
    return Array.from({ length: 12 }, (_, index) => {
      const cursor = current.subtract(11 - index, 'month').startOf('month');
      return {
        key: cursor.format('YYYY-MM-01 00:00:00'),
        label: formatTrendLabel(cursor.format('YYYY-MM-01 00:00:00'), period),
      };
    });
  }

  return Array.from({ length: 30 }, (_, index) => {
    const cursor = current.subtract(29 - index, 'day').startOf('day');
    return {
      key: cursor.format('YYYY-MM-DD 00:00:00'),
      label: formatTrendLabel(cursor.format('YYYY-MM-DD 00:00:00'), period),
    };
  });
}

export function aggregateTrendSeries(seriesList = [], period = 'day', now = dayjs()) {
  const grouped = new Map();

  seriesList.forEach((series) => {
    const values = Array.isArray(series?.values) ? series.values : [];

    values.forEach((item) => {
      const key = normalizeTrendKey(item?.x, period);
      const value = toFiniteNumber(item?.yformat ?? item?.y ?? item?.value);

      if (!key || value === null) {
        return;
      }

      grouped.set(key, (grouped.get(key) || 0) + value);
    });
  });

  return buildNaturalTrendAxis(period, now).map(({ key, label }) => ({
    name: label,
    value: grouped.has(key) ? grouped.get(key) : PLACEHOLDER,
  }));
}

export function getTrendSeriesQueryParams(period = 'day', now = dayjs()) {
  const current = dayjs(now);
  const isMonth = period === 'month';

  return {
    collectFrequency: isMonth ? 'month' : 'day',
    monitorItemCode: 'w_wv_out_total',
    facilitySubTypes: 'water_supply_plant',
    startTime: isMonth
      ? current.subtract(11, 'month').startOf('month').format('YYYY-MM-DD HH:mm:ss')
      : current.subtract(29, 'day').startOf('day').format('YYYY-MM-DD HH:mm:ss'),
    endTime: current.endOf('day').format('YYYY-MM-DD HH:mm:ss'),
  };
}

export function resolveTrendUnit(seriesList = [], fallback = '吨') {
  const firstSeries = Array.isArray(seriesList) ? seriesList[0] : null;
  const unit = firstSeries?.unit;

  return unit ? String(unit) : fallback;
}

export function resolveDesignCapacityValue(value, period = 'day') {
  const base = toFiniteNumber(value);

  if (base === null) {
    return PLACEHOLDER;
  }

  return period === 'month' ? base * 30 : base;
}

export function getWaterInfoQueryParams(period = 'day', now = dayjs()) {
  const current = dayjs(now);
  const isMonth = period === 'month';

  return {
    startTime: isMonth
      ? current.startOf('month').format('YYYY-MM-DD HH:mm:ss')
      : current.startOf('day').format('YYYY-MM-DD HH:mm:ss'),
    endTime: current.endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    timeType: isMonth ? 2 : 1,
    collectFrequency: isMonth ? 'month' : 'day',
  };
}

export function resolveTrendChartBoundaryGap() {
  return ['6%', '10%'];
}

export { PLACEHOLDER };
