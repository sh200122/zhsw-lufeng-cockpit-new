import test from 'node:test';
import assert from 'node:assert/strict';
import dayjs from 'dayjs';

import {
  buildWaterVolumeTrendChartData,
  getWaterVolumeTrendQueryParams,
  normalizeWaterVolumeTrendSeries,
  shouldShowWaterVolumeTrendRange,
  WATER_VOLUME_TREND_PERIOD_ITEMS,
  WATER_VOLUME_TREND_POINT_OPTIONS,
} from '../src/WaterVolumeTrend/logic.js';

test('water volume trend exposes fixed period items and point options', () => {
  assert.deepEqual(WATER_VOLUME_TREND_PERIOD_ITEMS, [
    { key: 'day', label: '近24小时' },
    { key: 'week', label: '近7天' },
    { key: 'month', label: '近30天' },
    { key: 'custom', label: '自定义' },
  ]);

  assert.deepEqual(WATER_VOLUME_TREND_POINT_OPTIONS, [
    { key: 'w_wv_out_total', label: '出水量', color: '#16E4FF' },
    { key: 'w_wv_in_total', label: '进水量', color: '#7CFF3A' },
  ]);
});

test('water volume trend only shows range picker in custom mode', () => {
  assert.equal(shouldShowWaterVolumeTrendRange('day'), false);
  assert.equal(shouldShowWaterVolumeTrendRange('week'), false);
  assert.equal(shouldShowWaterVolumeTrendRange('month'), false);
  assert.equal(shouldShowWaterVolumeTrendRange('custom'), true);
});

test('water volume trend builds query params for last 24 hours', () => {
  const result = getWaterVolumeTrendQueryParams({
    period: 'day',
    monitorItemCode: 'w_wv_out_total',
    now: dayjs('2026-07-03 12:00:00'),
  });

  assert.deepEqual(result, {
    facilityIds: '152484172605782028',
    collectFrequency: 'hour',
    monitorItemCode: 'w_wv_out_total',
    startTime: '2026-07-02 12:00:00',
    endTime: '2026-07-03 12:00:00',
  });
});

test('water volume trend builds query params for last 30 days', () => {
  const result = getWaterVolumeTrendQueryParams({
    period: 'month',
    monitorItemCode: 'w_wv_in_total',
    now: dayjs('2026-07-03 12:00:00'),
  });

  assert.equal(result.startTime, '2026-06-04 00:00:00');
  assert.equal(result.endTime, '2026-07-03 23:59:59');
  assert.equal(result.collectFrequency, 'day');
});

test('water volume trend normalizes eCharts series data', () => {
  const result = normalizeWaterVolumeTrendSeries([
    {
      unit: '万吨',
      values: [
        { x: '2026-07-03 00:00:00', y: 3.2 },
        { x: '2026-07-03 01:00:00', yformat: 4.6 },
      ],
    },
  ]);

  assert.equal(result.unit, '万吨');
  assert.deepEqual(result.points, [
    { rawTime: '2026-07-03 00:00:00', name: '2026-07-03 00:00:00', value: 3.2 },
    { rawTime: '2026-07-03 01:00:00', name: '2026-07-03 01:00:00', value: 4.6 },
  ]);
});

test('water volume trend builds chart config from normalized points', () => {
  const result = buildWaterVolumeTrendChartData({
    points: [
      { name: '2026-07-03 00:00:00', value: 3.2 },
      { name: '2026-07-03 01:00:00', value: 4.6 },
    ],
    unit: '万吨',
  });

  assert.equal(result.unit, '万吨');
  assert.equal(result.yAxisMin, 0);
  assert.equal(result.yAxisMax, 6);
  assert.deepEqual(result.data, [
    { name: '2026-07-03 00:00:00', value: 3.2 },
    { name: '2026-07-03 01:00:00', value: 4.6 },
  ]);
});
