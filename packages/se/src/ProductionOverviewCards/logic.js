import dayjs from 'dayjs';

export const PLACEHOLDER = '-';

export const FACTOR_MONITOR_ITEM_CODES = {
  outPressure: 'w_pressure_out',
  inResidualChlorine: 'w_wq_in_yulv',
  inTurbidity: 'w_wq_in_zd',
  inPh: 'w_wq_in_ph',
  outResidualChlorine: 'w_wq_out_yulv',
  outTurbidity: 'w_wq_out_zd',
  outPh: 'w_wq_out_ph',
};

function toFiniteNumber(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

function toDisplayNumber(value) {
  const num = toFiniteNumber(value);
  return num === null ? PLACEHOLDER : num;
}

function toRoundedNumber(value, digits = 1) {
  if (!Number.isFinite(value)) {
    return PLACEHOLDER;
  }

  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function toDisplayText(value) {
  if (value === null || value === undefined || value === '') {
    return PLACEHOLDER;
  }

  return String(value);
}

function getList(data) {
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

export function resolveFirstFacility(data) {
  const list = getList(data);
  return list[0] || null;
}

export function getProductionWaterInfoQueryParams(facilityId, now = dayjs()) {
  const current = dayjs(now);

  return {
    startTime: current.startOf('day').format('YYYY-MM-DD HH:mm:ss'),
    endTime: current.endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    timeType: 1,
    collectFrequency: 'day',
    facilityId,
  };
}

export function indexFactorsByCode(rows = []) {
  return rows.reduce((acc, item) => {
    const code = item?.monitorItemCode;

    if (!code) {
      return acc;
    }

    acc[code] = item;
    return acc;
  }, {});
}

function getFactorDisplay(factorMap, code) {
  const factor = factorMap?.[code];

  return {
    value: toDisplayText(factor?.formatValue),
    unit: factor?.unit ? String(factor.unit) : '',
  };
}

function getLoadRatio(totalWaterSupply, totalWaterSupplyDeal) {
  const supply = toFiniteNumber(totalWaterSupply);
  const capacity = toFiniteNumber(totalWaterSupplyDeal);

  if (supply === null || capacity === null || capacity === 0) {
    return PLACEHOLDER;
  }

  return toRoundedNumber((supply / capacity) * 100, 2);
}

export function buildProductionOverviewData({ facility, waterInfo, factorRows }) {
  const factorMap = indexFactorsByCode(factorRows);

  return {
    title: toDisplayText(facility?.name),
    totalWaterSupply: toDisplayNumber(waterInfo?.totalWaterSupply),
    totalWaterSupplyDeal: toDisplayNumber(waterInfo?.totalWaterSupplyDeal),
    loadRatio: getLoadRatio(waterInfo?.totalWaterSupply, waterInfo?.totalWaterSupplyDeal),
    outPressure: getFactorDisplay(factorMap, FACTOR_MONITOR_ITEM_CODES.outPressure),
    inQuality: {
      residualChlorine: getFactorDisplay(factorMap, FACTOR_MONITOR_ITEM_CODES.inResidualChlorine),
      turbidity: getFactorDisplay(factorMap, FACTOR_MONITOR_ITEM_CODES.inTurbidity),
      ph: getFactorDisplay(factorMap, FACTOR_MONITOR_ITEM_CODES.inPh),
    },
    outQuality: {
      residualChlorine: getFactorDisplay(factorMap, FACTOR_MONITOR_ITEM_CODES.outResidualChlorine),
      turbidity: getFactorDisplay(factorMap, FACTOR_MONITOR_ITEM_CODES.outTurbidity),
      ph: getFactorDisplay(factorMap, FACTOR_MONITOR_ITEM_CODES.outPh),
    },
  };
}
