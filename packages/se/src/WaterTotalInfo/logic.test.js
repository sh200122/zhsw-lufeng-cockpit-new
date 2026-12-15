const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const sourcePath = path.join(__dirname, 'logic.js');
const source = fs
  .readFileSync(sourcePath, 'utf8')
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ')
  .concat('\nmodule.exports = { WATER_TOTAL_INFO_INCREASE_TIP, WATER_TOTAL_INFO_DECREASE_TIP, WATER_TOTAL_INFO_ZERO_USE_TIP, WATER_TOTAL_INFO_ITEMS, WATER_USAGE_ANALYSIS_TYPES, formatAnalysisMonth, buildWaterTotalInfoQueryBodies, normalizeWaterTotalInfoItems, buildWaterTotalInfoItemsFromStatistics };');

const sandbox = { module: { exports: {} }, exports: {} };
vm.runInNewContext(source, sandbox, { filename: sourcePath });

const {
  WATER_TOTAL_INFO_INCREASE_TIP,
  WATER_TOTAL_INFO_DECREASE_TIP,
  WATER_TOTAL_INFO_ZERO_USE_TIP,
  WATER_TOTAL_INFO_ITEMS,
  WATER_USAGE_ANALYSIS_TYPES,
  formatAnalysisMonth,
  buildWaterTotalInfoQueryBodies,
  normalizeWaterTotalInfoItems,
  buildWaterTotalInfoItemsFromStatistics,
} = sandbox.module.exports;

assert.strictEqual(WATER_TOTAL_INFO_INCREASE_TIP, '环比≥30%时判定为异常骤增');
assert.strictEqual(WATER_TOTAL_INFO_DECREASE_TIP, '环比降低30%以上或较前三个月平均值降低30%以上判定为异常骤减');
assert.strictEqual(WATER_TOTAL_INFO_ZERO_USE_TIP, '当月用水量小于1吨判定为零吨用水');
assert.strictEqual(WATER_TOTAL_INFO_ITEMS.length, 3);

const defaults = normalizeWaterTotalInfoItems();
assert.strictEqual(
  JSON.stringify(defaults.map((item) => item.label)),
  JSON.stringify(['上月水量骤增', '上月水量骤减', '本月0吨用水']),
);
assert.strictEqual(
  JSON.stringify(defaults.map((item) => item.value)),
  JSON.stringify([70, 20, 50]),
);
assert.strictEqual(defaults[2].dialValue, 0);
assert.strictEqual(defaults[2].percent, 0);
assert.strictEqual(
  JSON.stringify(defaults.map((item) => item.tip)),
  JSON.stringify([
    WATER_TOTAL_INFO_INCREASE_TIP,
    WATER_TOTAL_INFO_DECREASE_TIP,
    WATER_TOTAL_INFO_ZERO_USE_TIP,
  ]),
);

const custom = normalizeWaterTotalInfoItems([
  { key: 'custom-increase', label: 'A', value: '12', unit: '户' },
  { type: 'dial', label: 'B', value: 'bad', dialValue: '9', percent: '18' },
]);

assert.strictEqual(custom[0].key, 'custom-increase');
assert.strictEqual(custom[0].value, 12);
assert.strictEqual(custom[1].type, 'dial');
assert.strictEqual(custom[1].value, 20);
assert.strictEqual(custom[1].dialValue, 9);
assert.strictEqual(custom[1].percent, 18);

assert.strictEqual(formatAnalysisMonth(new Date('2026-01-15T00:00:00')), '2026-01');
assert.strictEqual(formatAnalysisMonth('2026-04-30T23:59:59'), '2026-04');

const queryBodies = buildWaterTotalInfoQueryBodies('2026-07');
assert.strictEqual(JSON.stringify(queryBodies.increase), JSON.stringify({
  analysisMonth: '2026-07',
  page: 0,
  analysisTypes: [WATER_USAGE_ANALYSIS_TYPES.suddenIncrease],
  size: 10,
  sort: 'monthOnMonthPercentage,DESC',
}));
assert.strictEqual(JSON.stringify(queryBodies.decrease), JSON.stringify({
  analysisMonth: '2026-07',
  page: 0,
  analysisTypes: [WATER_USAGE_ANALYSIS_TYPES.suddenDecrease],
  size: 10,
  sort: 'monthOnMonthPercentage,DESC',
}));
assert.strictEqual(JSON.stringify(queryBodies.zeroUse), JSON.stringify({
  analysisMonth: '2026-07',
  page: 0,
  analysisTypes: [
    WATER_USAGE_ANALYSIS_TYPES.zeroWater,
    WATER_USAGE_ANALYSIS_TYPES.currentMonthZeroWater,
  ],
  size: 10,
  sort: '',
}));

const apiItems = buildWaterTotalInfoItemsFromStatistics({
  increase: {
    data: {
      sudden_increase: {
        count: 1,
      },
    },
  },
  decrease: {
    data: {
      sudden_decrease: {
        count: '2',
      },
    },
  },
  zeroUse: {
    data: {
      zero_water: {
        count: 9,
      },
      current_month_zero_water: {
        count: 0,
      },
    },
  },
});

assert.strictEqual(JSON.stringify(apiItems.map((item) => item.value)), JSON.stringify([1, 2, 0]));

const emptyDataItems = buildWaterTotalInfoItemsFromStatistics({
  increase: {
    data: {},
  },
  decrease: {
    data: {},
  },
  zeroUse: {
    data: {},
  },
});

assert.strictEqual(JSON.stringify(emptyDataItems.map((item) => item.value)), JSON.stringify(['-', '-', '-']));

const failedRequestItems = buildWaterTotalInfoItemsFromStatistics({
  increase: undefined,
  decrease: undefined,
  zeroUse: undefined,
});

assert.strictEqual(JSON.stringify(failedRequestItems.map((item) => item.value)), JSON.stringify(['-', '-', '-']));

const missingCountItems = buildWaterTotalInfoItemsFromStatistics({
  increase: { data: { sudden_increase: {} } },
  decrease: { data: { sudden_decrease: {} } },
  zeroUse: { data: { current_month_zero_water: {} } },
});

assert.strictEqual(JSON.stringify(missingCountItems.map((item) => item.value)), JSON.stringify(['-', '-', '-']));

console.log('WaterTotalInfo logic tests passed');
