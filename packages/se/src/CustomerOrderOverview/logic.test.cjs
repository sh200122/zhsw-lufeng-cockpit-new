const assert = require('assert');
const fs = require('fs');
const path = require('path');

const logicPath = path.join(__dirname, 'logic.js');
const source = fs
  .readFileSync(logicPath, 'utf8')
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ');

const moduleFactory = new Function(
  `${source}
return {
  CUSTOMER_ORDER_OVERVIEW_TITLE,
  CUSTOMER_ORDER_OVERVIEW_HANDLING_TITLE,
  CUSTOMER_ORDER_OVERVIEW_TREND_TITLE,
  CUSTOMER_ORDER_OVERVIEW_METRIC_COLUMNS,
  CUSTOMER_ORDER_OVERVIEW_TABLE_COLUMNS,
  CUSTOMER_ORDER_OVERVIEW_TABLE_ROWS,
  CUSTOMER_ORDER_OVERVIEW_TREND_DATA,
  normalizeCustomerOrderOverviewRows,
  normalizeCustomerOrderOverviewTrendData,
  normalizeCustomerOrderOverviewData,
};`,
);

const logic = moduleFactory();

assert.strictEqual(logic.CUSTOMER_ORDER_OVERVIEW_TITLE, '客服工单总览');
assert.strictEqual(logic.CUSTOMER_ORDER_OVERVIEW_HANDLING_TITLE, '工单办理');
assert.strictEqual(logic.CUSTOMER_ORDER_OVERVIEW_TREND_TITLE, '近一年工单趋势');
assert.deepStrictEqual(
  logic.CUSTOMER_ORDER_OVERVIEW_METRIC_COLUMNS.map((item) => item.label),
  ['工单总数', '已办结'],
);
assert.deepStrictEqual(
  logic.CUSTOMER_ORDER_OVERVIEW_TABLE_COLUMNS.map((item) => item.title),
  ['', '工单总数', '已办结'],
);
assert.ok(
  logic.CUSTOMER_ORDER_OVERVIEW_TABLE_ROWS.every(
    (row) => !Object.prototype.hasOwnProperty.call(row, 'satisfaction'),
  ),
);

assert.deepStrictEqual(logic.normalizeCustomerOrderOverviewRows(), [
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
]);

assert.deepStrictEqual(
  logic.normalizeCustomerOrderOverviewRows([
    {
      label: '测试',
      total: 12,
      completed: 10,
    },
  ]),
  [
    {
      key: 'this-year',
      label: '测试',
      total: '12',
      closed: '10',
    },
  ],
);

assert.strictEqual(logic.normalizeCustomerOrderOverviewRows(null).length, 3);
assert.deepStrictEqual(logic.normalizeCustomerOrderOverviewRows([]), []);
assert.strictEqual(
  logic.normalizeCustomerOrderOverviewRows([{ label: '', total: null, closed: undefined }])[0].label,
  '今年',
);
assert.strictEqual(
  logic.normalizeCustomerOrderOverviewRows([{ label: '', total: null, closed: undefined }])[0].total,
  '7042',
);

const trend = logic.normalizeCustomerOrderOverviewTrendData();
assert.strictEqual(trend.length, 7);
assert.deepStrictEqual(
  trend.map((item) => item.name),
  ['2025-06', '2025-08', '2025-10', '2025-12', '2026-02', '2026-04', '2026-06'],
);
assert.ok(trend.every((item) => item.receivable === 0));
assert.ok(trend.every((item) => item.rate === 0));
assert.strictEqual(trend[0].actual, 66);
assert.strictEqual(trend[3].actual, 49);

assert.deepStrictEqual(
  logic.normalizeCustomerOrderOverviewTrendData([
    { name: '2026-08', count: '88' },
  ]),
  [
    {
      name: '2026-08',
      receivable: 0,
      actual: 88,
      rate: 0,
    },
  ],
);
assert.strictEqual(
  logic.normalizeCustomerOrderOverviewTrendData([{ name: '2026-09', value: 1 }])[0].actual,
  1,
);

assert.strictEqual(logic.normalizeCustomerOrderOverviewTrendData(null).length, 7);
assert.deepStrictEqual(logic.normalizeCustomerOrderOverviewTrendData([]), []);
assert.strictEqual(
  logic.normalizeCustomerOrderOverviewTrendData([{ name: '', actual: 'bad' }])[0].actual,
  66,
);

assert.deepStrictEqual(
  logic.normalizeCustomerOrderOverviewData({
    rows: [
      { label: '今年', total: 3, closed: 2 },
    ],
    trend: [
      { name: '2026-07', count: 5 },
    ],
  }),
  {
    tableRows: [
      {
        key: 'this-year',
        label: '今年',
        total: '3',
        closed: '2',
      },
    ],
    trendData: [
      {
        name: '2026-07',
        receivable: 0,
        actual: 5,
        rate: 0,
      },
    ],
  },
);
assert.deepStrictEqual(logic.normalizeCustomerOrderOverviewData({}), {
  tableRows: [],
  trendData: [],
});

console.log('CustomerOrderOverview logic tests passed');
