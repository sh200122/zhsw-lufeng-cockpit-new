import test from 'node:test';
import assert from 'node:assert/strict';
import dayjs from 'dayjs';

import {
  getRealtimeMonitoringChartRange,
  normalizeRealtimeMonitoringData,
  normalizeRealtimeMonitoringItems,
  REALTIME_MONITORING_FACILITY_ID,
} from '../src/RealtimeMonitoring/logic.js';

test('realtime monitoring exposes the fixed facility id', () => {
  assert.equal(REALTIME_MONITORING_FACILITY_ID, '152484172605782028');
});

test('normalizeRealtimeMonitoringItems maps realtime factors by monitor item code', () => {
  const result = normalizeRealtimeMonitoringItems([
    { monitorItemCode: 'w_wv_in_now', opcCode: 'w_flow_now_in', formatValue: '156', unit: 'm³/h' },
    { monitorItemCode: 'w_wq_in_zd', formatValue: '0.56', unit: 'NTU' },
    { monitorItemCode: 'w_dc_pac_now', formatValue: '8', unit: 'm³/h' },
  ]);

  assert.deepEqual(result, [
    { key: 'instantFlow', label: '进水瞬时流量', value: '156', unit: 'm³/h', theme: 'blue' },
    { key: 'turbidity', label: '进水浊度', value: '0.56', unit: 'NTU', theme: 'green' },
    { key: 'dosingFlow', label: '加药流量', value: '8', unit: 'm³/h', theme: 'gold' },
  ]);
});

test('normalizeRealtimeMonitoringData maps eCharts values x/y into bar and line series', () => {
  const result = normalizeRealtimeMonitoringData({
    realtimeFactors: [],
    dosingSeries: [
      {
        monitorItemCode: 'w_dc_pac_total',
        values: {
          x: ['08:00', '09:00'],
          y: ['1.5', ''],
        },
      },
    ],
    turbiditySeries: [
      {
        monitorItemCode: 'w_wq_out_zd',
        values: [
          { x: '08:00', y: '0.42' },
          { x: '09:00', y: '0.45' },
        ],
      },
    ],
  });

  assert.deepEqual(result.chartData, [
    { name: '08:00', value: 1.5 },
    { name: '09:00', value: null },
  ]);
  assert.deepEqual(result.turbidityData, [0.42, 0.45]);
});

test('normalizeRealtimeMonitoringData uses turbidity x-axis when dosing has no data', () => {
  const result = normalizeRealtimeMonitoringData({
    realtimeFactors: { rows: [{ monitorItemCode: 'w_wq_in_zd', formatValue: '', unit: 'NTU' }] },
    dosingSeries: [],
    turbiditySeries: [
      {
        monitorItemCode: 'w_wq_out_zd',
        values: [
          { x: '08:00', y: '0.42' },
          { x: '09:00', y: 'bad-number' },
        ],
      },
    ],
  });

  assert.equal(result.monitorItems[1].value, '-');
  assert.deepEqual(result.chartData, [
    { name: '08:00', value: null },
    { name: '09:00', value: null },
  ]);
  assert.deepEqual(result.turbidityData, [0.42, null]);
});

test('getRealtimeMonitoringChartRange builds the latest 24 hour range', () => {
  const result = getRealtimeMonitoringChartRange(dayjs('2026-07-09 12:30:00'));

  assert.deepEqual(result, {
    startTime: '2026-07-08 12:30:00',
    endTime: '2026-07-09 12:30:00',
  });
});
