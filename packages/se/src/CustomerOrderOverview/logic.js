export const CUSTOMER_ORDER_OVERVIEW_TITLE = '客服工单总览';
export const CUSTOMER_ORDER_OVERVIEW_HANDLING_TITLE = '工单办理';
export const CUSTOMER_ORDER_OVERVIEW_TREND_TITLE = '近一年工单趋势';

export const CUSTOMER_ORDER_OVERVIEW_METRIC_COLUMNS = [
  {
    key: 'total',
    label: '工单总数',
    variant: 'blue',
  },
  {
    key: 'closed',
    label: '已办结',
    variant: 'cyan',
  },
];

export const CUSTOMER_ORDER_OVERVIEW_TABLE_COLUMNS = [
  {
    dataIndex: 'label',
    key: 'label',
    title: '',
    width: 72,
    variant: 'label',
  },
  {
    dataIndex: 'total',
    key: 'total',
    title: '工单总数',
    width: 169,
    variant: 'blue',
  },
  {
    dataIndex: 'closed',
    key: 'closed',
    title: '已办结',
    width: 140,
    variant: 'cyan',
  },
];

export const CUSTOMER_ORDER_OVERVIEW_TABLE_ROWS = [
  {
    key: 'this-year',
    label: '今年',
    total: '7042',
    closed: '7042',
  },
  {
    key: 'last-year',
    label: '去年',
    total: '7042',
    closed: '7042',
  },
  {
    key: 'before-last-year',
    label: '前年',
    total: '7042',
    closed: '7042',
  },
];

export const CUSTOMER_ORDER_OVERVIEW_TREND_DATA = [
  { name: '2025-06', actual: 66 },
  { name: '2025-08', actual: 56 },
  { name: '2025-10', actual: 37 },
  { name: '2025-12', actual: 49 },
  { name: '2026-02', actual: 58 },
  { name: '2026-04', actual: 56 },
  { name: '2026-06', actual: 58 },
];

function toDisplayText(value, fallback = '-') {
  if (value === null || value === undefined || value === '') {
    return fallback;
  }

  return String(value);
}

function toFiniteNumber(value, fallback = 0) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

export function normalizeCustomerOrderOverviewRows(rows = CUSTOMER_ORDER_OVERVIEW_TABLE_ROWS) {
  const source = Array.isArray(rows)
    ? rows
    : CUSTOMER_ORDER_OVERVIEW_TABLE_ROWS;

  return source.map((row, index) => {
    const fallback = CUSTOMER_ORDER_OVERVIEW_TABLE_ROWS[index] || {};
    const label = toDisplayText(row?.label, fallback.label || '--');

    return {
      key: row?.key || fallback.key || `customer-order-row-${index}`,
      label,
      total: toDisplayText(row?.total, fallback.total),
      closed: toDisplayText(row?.closed ?? row?.completed, fallback.closed),
    };
  });
}

export function normalizeCustomerOrderOverviewTrendData(
  trendData = CUSTOMER_ORDER_OVERVIEW_TREND_DATA,
) {
  const source = Array.isArray(trendData)
    ? trendData
    : CUSTOMER_ORDER_OVERVIEW_TREND_DATA;

  return source.map((item, index) => {
    const fallback = CUSTOMER_ORDER_OVERVIEW_TREND_DATA[index] || {};

    return {
      name: toDisplayText(item?.name, fallback.name || `trend-${index + 1}`),
      receivable: 0,
      actual: toFiniteNumber(
        item?.actual ?? item?.value ?? item?.count,
        toFiniteNumber(fallback.actual),
      ),
      rate: 0,
    };
  });
}

export function normalizeCustomerOrderOverviewData(data = {}) {
  return {
    tableRows: normalizeCustomerOrderOverviewRows(data?.rows ?? []),
    trendData: normalizeCustomerOrderOverviewTrendData(data?.trend ?? []),
  };
}
