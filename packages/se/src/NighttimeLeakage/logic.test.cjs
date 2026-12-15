const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const sourcePath = path.join(__dirname, 'logic.js');
const source = fs.readFileSync(sourcePath, 'utf8');
const transformed = source
  .replace("import dayjs from 'dayjs';", "const dayjs = require('dayjs');")
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ')
  .concat(`
module.exports = {
  NIGHTTIME_LEAKAGE_LEFT_AXIS_TICKS,
  buildNighttimeLeakageDateRange,
  buildNighttimeLeakageLinePoints,
  buildNighttimeLeakageSummaryParams,
  buildNighttimeLeakageTrendParams,
  buildNighttimeLeakageViewModelFromApi,
  getNighttimeLeakageChartConfig,
  normalizeNighttimeLeakageModel,
  resolveNighttimeLeakageChartTitle,
};
`);

const tempPath = path.join(__dirname, `.__nighttime-leakage-logic-${Date.now()}.cjs`);
fs.writeFileSync(tempPath, transformed);
const logic = require(tempPath);
fs.unlinkSync(tempPath);

assert.deepEqual(
  logic.buildNighttimeLeakageDateRange({
    timeType: 'month',
    timeValue: '2026-07-09',
  }),
  {
    startDate: '2026-07-01',
    endDate: '2026-07-31',
  },
);

assert.deepEqual(
  logic.buildNighttimeLeakageSummaryParams({
    partitionInfo: { id: 9 },
    timeType: 'month',
    timeValue: '2026-07-09',
  }),
  {
    startDate: '2026-07-01',
    endDate: '2026-07-31',
    partitionAreaId: 9,
    collectFrequency: 'month',
    needTb: true,
    needHb: true,
  },
);

assert.deepEqual(
  logic.buildNighttimeLeakageTrendParams({
    partitionAreaId: 'dma-1',
    timeType: 'year',
    timeValue: '2025-07-09',
  }),
  {
    startDate: '2025-01-01',
    endDate: '2025-12-31',
    partitionAreaId: 'dma-1',
    collectFrequency: 'month',
    needTb: true,
    needHb: true,
  },
);

const apiModel = logic.buildNighttimeLeakageViewModelFromApi({
  summary: {
    avgMinNightValue: 12,
    avgMinNightValueTb: -3.5,
    avgMinNightValueHb: 1.2,
    nightCumulativeFlowValue: 34,
    nightCumulativeFlowValueTb: 2.4,
    nightCumulativeFlowValueHb: -0.5,
    nightReasonableFlowValue: 56,
  },
  trend: [
    { time: '2026-07-01', minNightValue: 10, tbMinNightValue: 8 },
    { time: '2026-07-02', minNightValue: 18, tbMinNightValue: 16 },
    { time: '2026-07-03', minNightValue: 14, tbMinNightValue: 12 },
  ],
});

assert.equal(apiModel.metrics[0].value, 12);
assert.equal(apiModel.chartTitle, '分区名称夜间最小流量趋势');
assert.equal(apiModel.metrics[0].compares[0].trend, 'down');
assert.equal(apiModel.metrics[1].compares[1].trend, 'down');
assert.deepEqual(apiModel.xAxisLabels, ['01', '02', '03']);
assert.deepEqual(apiModel.chart.currentSeries, [10, 18, 14]);
assert.deepEqual(apiModel.chart.lastYearSeries, [8, 16, 12]);
assert.equal(apiModel.chart.useDynamicLines, true);

const normalizedModel = logic.normalizeNighttimeLeakageModel(apiModel);
const chartConfig = logic.getNighttimeLeakageChartConfig(normalizedModel);

assert.equal(chartConfig.yAxisMax >= 20, true);
assert.equal(chartConfig.data.length, 3);
assert.equal(chartConfig.data[1].line, 18);

const points = logic.buildNighttimeLeakageLinePoints([10, 20, 30], {
  maxValue: 40,
});
assert.equal(points.length, 3);
assert.equal(points[0].x, 3);
assert.equal(points[2].x, 890);
assert.equal(points[2].y < points[0].y, true);
assert.equal(
  logic.resolveNighttimeLeakageChartTitle('一级分区1'),
  '一级分区1夜间最小流量趋势',
);

console.log('NighttimeLeakage logic tests passed');
