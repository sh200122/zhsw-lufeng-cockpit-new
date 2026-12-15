export const PLACEHOLDER = '-';

export const DATA_OVERVIEW_FACTOR_SLOTS = [
  { label: '出水压力', monitorItemCodes: ['w_pressure_out'] },
  { label: '流量-瞬时', monitorItemCodes: ['w_flow_now'] },
  { label: '流量-累计', monitorItemCodes: ['w_flow_total_out', 'w_wv_out_total'] },
  { label: '进水氨氮', monitorItemCodes: ['w_wq_in_nh3'] },
  { label: '出水pH', monitorItemCodes: ['w_wq_out_ph'] },
  { label: '出水浊度', monitorItemCodes: ['w_wq_out_zd'] },
  { label: '出水余氯', monitorItemCodes: ['w_wq_out_yulv'] },
];

function toDisplayText(value) {
  if (value === null || value === undefined || value === '') {
    return PLACEHOLDER;
  }

  return String(value);
}

export function indexRealtimeFactorsByCode(rows = []) {
  return rows.reduce((acc, item) => {
    const code = item?.monitorItemCode;

    if (!code) {
      return acc;
    }

    acc[code] = item;
    return acc;
  }, {});
}

function findMatchedFactor(factorMap, monitorItemCodes = []) {
  for (const code of monitorItemCodes) {
    if (factorMap[code]) {
      return {
        factor: factorMap[code],
        monitorItemCode: code,
      };
    }
  }

  return {
    factor: undefined,
    monitorItemCode: monitorItemCodes[0] || '',
  };
}

export function buildDataOverviewItems(rows = []) {
  const factorMap = indexRealtimeFactorsByCode(rows);

  return DATA_OVERVIEW_FACTOR_SLOTS.map((slot) => {
    const { factor, monitorItemCode } = findMatchedFactor(factorMap, slot.monitorItemCodes);

    return {
      label: slot.label,
      value: toDisplayText(factor?.formatValue),
      unit: factor?.unit ? String(factor.unit) : '',
      monitorItemCode,
    };
  });
}
