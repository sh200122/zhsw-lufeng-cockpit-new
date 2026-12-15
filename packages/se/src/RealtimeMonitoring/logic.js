import dayjs from 'dayjs';

export const REALTIME_MONITORING_FACILITY_ID = '152484172605782028';

export const REALTIME_MONITORING_CODES = {
  instantFlow: 'w_flow_now_in',
  inTurbidity: 'w_wq_in_zd',
  dosingFlow: 'w_dc_pac_now',
  dosingAmount: 'w_dc_pac_total',
  outTurbidity: 'w_wq_out_zd',
};

export const REALTIME_MONITORING_ITEMS = [
  {
    key: 'instantFlow',
    label: '进水瞬时流量',
    monitorItemCode: REALTIME_MONITORING_CODES.instantFlow,
    theme: 'blue',
  },
  {
    key: 'turbidity',
    label: '进水浊度',
    monitorItemCode: REALTIME_MONITORING_CODES.inTurbidity,
    theme: 'green',
  },
  {
    key: 'dosingFlow',
    label: '加药流量',
    monitorItemCode: REALTIME_MONITORING_CODES.dosingFlow,
    theme: 'gold',
  },
];

export const REALTIME_MONITORING_CHART_LEGEND = [
  { key: 'dosingAmount', name: '加药量', color: '#009DFF', type: 'bar' },
  { key: 'turbidity', name: '浊度', color: '#16E4FF', type: 'line' },
];

export const REALTIME_MONITORING_DEFAULT_VIEW_MODEL = {
  monitorItems: REALTIME_MONITORING_ITEMS.map((item) => ({
    ...item,
    value: '-',
    unit: '',
  })),
  chartData: [],
  turbidityData: [],
};

function toDisplayText(value) {
  if (value === null || value === undefined || value === '') {
    return '-';
  }

  return String(value);
}

export function formatRealtimeMonitoringAxisLabel(value) {
  const text = toDisplayText(value);
  if (text === '-') {
    return text;
  }

  const parsed = dayjs(text);
  if (parsed.isValid()) {
    return parsed.format('MM-DD HH:mm');
  }

  return text;
}

function toChartNumber(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

function normalizeRows(data) {
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.rows)) {
    return data.rows;
  }

  if (Array.isArray(data?.list)) {
    return data.list;
  }

  if (Array.isArray(data?.records)) {
    return data.records;
  }

  return [];
}

function indexFactorRows(rows = []) {
  return normalizeRows(rows).reduce((acc, row) => {
    [
      row?.monitorItemCode,
      row?.opcCode,
      row?.factorCode,
      row?.code,
    ].filter(Boolean).forEach((code) => {
      acc[code] = row;
    });
    return acc;
  }, Object.create(null));
}

export function normalizeRealtimeMonitoringItems(rows = []) {
  const factorMap = indexFactorRows(rows);

  return REALTIME_MONITORING_ITEMS.map((item) => {
    const factor = factorMap[item.monitorItemCode];

    return {
      key: item.key,
      label: item.label,
      value: toDisplayText(factor?.formatValue),
      unit: factor?.unit ? String(factor.unit) : '',
      theme: item.theme,
    };
  });
}

function getSeriesCode(series = {}) {
  return series.monitorItemCode || series.itemCode || series.code || series.factorCode;
}

function normalizeValuePairs(series = {}) {
  const values = series?.values;

  if (Array.isArray(values)) {
    return values.map((item, index) => ({
      name: toDisplayText(item?.x ?? item?.time ?? item?.name ?? item?.collectTime ?? index),
      value: toChartNumber(item?.y ?? item?.value ?? item?.formatValue),
    }));
  }

  if (values && Array.isArray(values.x) && Array.isArray(values.y)) {
    return values.x.map((x, index) => ({
      name: toDisplayText(x),
      value: toChartNumber(values.y[index]),
    }));
  }

  if (Array.isArray(series?.x) && Array.isArray(series?.y)) {
    return series.x.map((x, index) => ({
      name: toDisplayText(x),
      value: toChartNumber(series.y[index]),
    }));
  }

  return [];
}

function findSeries(seriesList = [], monitorItemCode) {
  return normalizeRows(seriesList).find((series) => getSeriesCode(series) === monitorItemCode);
}

function normalizeChartSeries(seriesList = [], monitorItemCode) {
  const series = findSeries(seriesList, monitorItemCode) || normalizeRows(seriesList)[0];
  return normalizeValuePairs(series);
}

function indexChartDataByName(data = []) {
  return data.reduce((acc, item) => {
    acc[item.name] = item.value;
    return acc;
  }, Object.create(null));
}

function mergeChartNames(primary = [], secondary = []) {
  const seen = new Set();
  return [...primary, ...secondary].reduce((acc, item) => {
    if (!seen.has(item.name)) {
      seen.add(item.name);
      acc.push(item.name);
    }
    return acc;
  }, []);
}

export function normalizeRealtimeMonitoringData({
  realtimeFactors,
  dosingSeries,
  turbiditySeries,
} = {}) {
  const dosingData = normalizeChartSeries(dosingSeries, REALTIME_MONITORING_CODES.dosingAmount);
  const turbidityData = normalizeChartSeries(turbiditySeries, REALTIME_MONITORING_CODES.outTurbidity);
  const dosingValueByName = indexChartDataByName(dosingData);
  const turbidityValueByName = indexChartDataByName(turbidityData);
  const chartNames = mergeChartNames(dosingData, turbidityData);

  return {
    monitorItems: normalizeRealtimeMonitoringItems(realtimeFactors),
    chartData: chartNames.map((name) => ({
      name,
      value: dosingValueByName[name] ?? null,
    })),
    turbidityData: chartNames.map((name) => turbidityValueByName[name] ?? null),
  };
}

export function hasRealtimeMonitoringChartData(chartData = [], turbidityData = []) {
  return [...normalizeRows(chartData), ...normalizeRows(turbidityData)].some((item) => {
    const value = item && typeof item === 'object' ? item.value : item;
    return value !== null && value !== undefined && value !== '';
  });
}

export function getRealtimeMonitoringChartRange(now = dayjs()) {
  const current = dayjs(now);

  return {
    startTime: current.subtract(24, 'hour').format('YYYY-MM-DD HH:mm:ss'),
    endTime: current.format('YYYY-MM-DD HH:mm:ss'),
  };
}
