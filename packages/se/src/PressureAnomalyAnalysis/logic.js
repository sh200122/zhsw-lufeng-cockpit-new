export const PERIOD_ITEMS = [
  { key: 'today', label: '今日' },
  { key: 'week', label: '近7日' },
  { key: 'custom', label: '自定义' },
];

const PLACEHOLDER = '-';

function toDisplayText(value) {
  if (value === null || value === undefined || value === '') {
    return PLACEHOLDER;
  }

  return String(value);
}

function toDisplayCount(value) {
  if (value === null || value === undefined || value === '') {
    return PLACEHOLDER;
  }

  const num = Number(value);
  if (!Number.isFinite(num)) {
    return toDisplayText(value);
  }

  return Number.isInteger(num) ? String(num) : String(num);
}

function toDisplayPressureValue(value) {
  const text = toDisplayText(value);
  return text === PLACEHOLDER ? text : `${text}MPa`;
}

function toProgress(value, maxValue) {
  const num = Number(value);
  const max = Number(maxValue);

  if (!Number.isFinite(num) || !Number.isFinite(max) || max <= 0) {
    return 0;
  }

  return (num / max) * 100;
}

function resolveTheme(index) {
  if (index === 0) {
    return 'gold';
  }

  if (index === 1) {
    return 'blue';
  }

  if (index === 2) {
    return 'orange';
  }

  return 'blue';
}

export function normalizePressureAnomalyRankItems(rows = []) {
  const sortedRows = [...rows].sort((a, b) => Number(b?.summaryCount || 0) - Number(a?.summaryCount || 0));
  const maxValue = sortedRows.reduce((acc, row) => {
    const next = Number(row?.summaryCount);
    return Number.isFinite(next) && next > acc ? next : acc;
  }, 0);

  return sortedRows.map((row, index) => ({
    rank: index + 1,
    label: toDisplayText(row?.facilityName),
    value: toDisplayCount(row?.summaryCount),
    unit: '次',
    progress: toProgress(row?.summaryCount, maxValue),
    theme: resolveTheme(index),
  }));
}

export function buildPressureAnomalyCard(row) {
  return {
    title: toDisplayText(row?.facilityName),
    icon: 'yld',
    items: [
      {
        label: '异常类型',
        value: toDisplayText(row?.ruleCalTypeName),
        valueTheme: 'blue',
        dividerTheme: 'blue',
      },
      {
        label: '异常值',
        value: toDisplayPressureValue(row?.abnormalValue),
        valueTheme: 'red',
        dividerTheme: 'red',
      },
      {
        label: '阈值上限',
        value: toDisplayPressureValue(row?.passRangeLe),
        valueTheme: 'green',
        dividerTheme: 'green',
      },
      {
        label: '阈值下限',
        value: toDisplayPressureValue(row?.passRangeGe),
        valueTheme: 'cyan',
        dividerTheme: 'blue',
      },
    ],
  };
}

export function normalizePressureAnomalyCards(rows = []) {
  return rows.map((row, index) => ({
    key: row?.id || row?.facilityId || row?.facilityName || `pressure-anomaly-${index}`,
    ...buildPressureAnomalyCard(row),
  }));
}
