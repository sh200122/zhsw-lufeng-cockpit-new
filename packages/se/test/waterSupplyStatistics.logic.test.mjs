import test from 'node:test';
import assert from 'node:assert/strict';
import * as waterSupplyLogic from '../src/WaterSupplyStatistics/logic.js';

import {
  aggregateTrendSeries,
  getTrendSeriesQueryParams,
  getWaterInfoQueryParams,
  resolveDesignCapacityValue,
  resolveTrendUnit,
} from '../src/WaterSupplyStatistics/logic.js';

test('aggregateTrendSeries sums all water supply plant series by day', () => {
  const result = aggregateTrendSeries([
    {
      values: [
        { x: '2026-06-01 00:00:00', yformat: 10 },
        { x: '2026-06-02 00:00:00', yformat: 12 },
      ],
    },
    {
      values: [
        { x: '2026-06-01 00:00:00', yformat: 4 },
        { x: '2026-06-02 00:00:00', y: 6 },
      ],
    },
  ], 'day', '2026-06-30 12:34:56');

  assert.deepEqual(result.slice(0, 3), [
    { name: '06-01', value: 14 },
    { name: '06-02', value: 18 },
    { name: '06-03', value: '-' },
  ]);
  assert.equal(result.length, 30);
});

test('aggregateTrendSeries matches natural-day axis when api returns YYYY-MM-DD keys', () => {
  const result = aggregateTrendSeries([
    {
      values: [
        { x: '2026-06-29', yformat: 1.1 },
        { x: '2026-07-02', yformat: 60.94 },
        { x: '2026-07-03', yformat: 83.72 },
      ],
    },
  ], 'day', '2026-07-03 12:34:56');

  assert.deepEqual(result.slice(28, 30), [
    { name: '07-02', value: 60.94 },
    { name: '07-03', value: 83.72 },
  ]);
});

test('resolveTrendUnit uses the first series unit', () => {
  const result = resolveTrendUnit([
    { unit: 'm3', values: [] },
    { unit: '吨', values: [] },
  ]);

  assert.equal(result, 'm3');
});

test('resolve display values for day and month periods', () => {
  assert.equal(resolveDesignCapacityValue(88, 'day'), 88);
  assert.equal(resolveDesignCapacityValue(88, 'month'), 2640);
});

test('build waterInfo query params for day period', () => {
  const result = getWaterInfoQueryParams('day', '2026-06-30 12:34:56');

  assert.deepEqual(result, {
    startTime: '2026-06-30 00:00:00',
    endTime: '2026-06-30 23:59:59',
    timeType: 1,
    collectFrequency: 'day',
  });
});

test('build waterInfo query params for month period', () => {
  const result = getWaterInfoQueryParams('month', '2026-06-30 12:34:56');

  assert.deepEqual(result, {
    startTime: '2026-06-01 00:00:00',
    endTime: '2026-06-30 23:59:59',
    timeType: 2,
    collectFrequency: 'month',
  });
});

test('aggregateTrendSeries formats month labels as YY-MM', () => {
  const result = aggregateTrendSeries(
    [
      {
        values: [{ x: '2025-08-01 00:00:00', yformat: 100 }],
      },
    ],
    'month',
    '2026-06-30 12:34:56',
  );

  assert.equal(result.length, 12);
  assert.deepEqual(result.slice(0, 3), [
    { name: '2025-07', value: '-' },
    { name: '2025-08', value: 100 },
    { name: '2025-09', value: '-' },
  ]);
});

test('build trend series query params for day period', () => {
  const result = getTrendSeriesQueryParams('day', '2026-06-30 12:34:56');

  assert.deepEqual(result, {
    collectFrequency: 'day',
    monitorItemCode: 'w_wv_out_total',
    facilitySubTypes: 'water_supply_plant',
    startTime: '2026-06-01 00:00:00',
    endTime: '2026-06-30 23:59:59',
  });
});

test('build trend series query params for month period', () => {
  const result = getTrendSeriesQueryParams('month', '2026-06-30 12:34:56');

  assert.deepEqual(result, {
    collectFrequency: 'month',
    monitorItemCode: 'w_wv_out_total',
    facilitySubTypes: 'water_supply_plant',
    startTime: '2025-07-01 00:00:00',
    endTime: '2026-06-30 23:59:59',
  });
});

test('resolve trend chart boundary gap keeps last date label away from edge', () => {
  assert.equal(
    typeof waterSupplyLogic.resolveTrendChartBoundaryGap,
    'function',
  );
  assert.deepEqual(
    waterSupplyLogic.resolveTrendChartBoundaryGap(),
    ['6%', '10%'],
  );
});
