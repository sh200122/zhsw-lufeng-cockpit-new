const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const sourcePath = path.join(__dirname, 'logic.js');
const source = fs
  .readFileSync(sourcePath, 'utf8')
  .replace(/^import dayjs from 'dayjs';/m, "const dayjs = require('dayjs');")
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ');

const moduleFactory = new Function(
  'require',
  `${source}
return {
  REALTIME_MONITORING_DEFAULT_VIEW_MODEL,
  formatRealtimeMonitoringAxisLabel,
  hasRealtimeMonitoringChartData,
  normalizeRealtimeMonitoringData,
  normalizeRealtimeMonitoringItems,
};`,
);

const logic = moduleFactory(require);

assert.deepEqual(
  logic.REALTIME_MONITORING_DEFAULT_VIEW_MODEL.monitorItems.map((item) => item.value),
  ['-', '-', '-'],
);
assert.equal(
  logic.hasRealtimeMonitoringChartData(
    logic.REALTIME_MONITORING_DEFAULT_VIEW_MODEL.chartData,
    logic.REALTIME_MONITORING_DEFAULT_VIEW_MODEL.turbidityData,
  ),
  false,
);
assert.equal(logic.hasRealtimeMonitoringChartData([{ name: '10:00', value: 0 }], []), true);
assert.equal(logic.hasRealtimeMonitoringChartData([], [null]), false);
assert.equal(logic.hasRealtimeMonitoringChartData([], [0]), true);
assert.equal(
  logic.formatRealtimeMonitoringAxisLabel('2026-07-14 10:00:00'),
  '07-14 10:00',
);
assert.equal(logic.formatRealtimeMonitoringAxisLabel('18:00'), '18:00');
assert.equal(logic.formatRealtimeMonitoringAxisLabel('-'), '-');

const normalized = logic.normalizeRealtimeMonitoringData({
  realtimeFactors: [],
  dosingSeries: [],
  turbiditySeries: [],
});
assert.deepEqual(normalized.monitorItems.map((item) => item.value), ['-', '-', '-']);
assert.equal(logic.hasRealtimeMonitoringChartData(normalized.chartData, normalized.turbidityData), false);

console.log('RealtimeMonitoring logic tests passed');
