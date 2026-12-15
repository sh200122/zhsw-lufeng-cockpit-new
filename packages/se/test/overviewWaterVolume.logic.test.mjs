import test from 'node:test';
import assert from 'node:assert/strict';
import dayjs from 'dayjs';

import {
  OVERVIEW_WATER_VOLUME_METRICS,
  OVERVIEW_WATER_VOLUME_TABS,
  buildOverviewWaterVolumeBoardTrendData,
  buildOverviewWaterVolumeMetrics,
  buildOverviewWaterVolumePredictionData,
  buildOverviewWaterVolumeRealtimeTrendData,
  getOverviewWaterVolumeChartConfig,
  getOverviewWaterVolumePredictionQueryParams,
  getOverviewWaterVolumeTrendQueryParams,
} from '../src/OverviewWaterVolume/logic.js';

test('overview water volume exposes the expected tab options', () => {
  assert.deepEqual(OVERVIEW_WATER_VOLUME_TABS, [
    { key: 'trend', label: '水量趋势分析' },
    { key: 'forecast', label: '水量预测' },
  ]);
});

test('overview water volume returns middle trend chart config', () => {
  const result = getOverviewWaterVolumeChartConfig().middleTrend;

  assert.equal(result.chartType, 'line');
  assert.equal(result.unit, '万吨');
  assert.deepEqual(result.legend, ['昨日供水量', '今日供水量']);
  assert.equal(result.data.length, 0);
});

test('overview water volume returns board trend chart config', () => {
  const result = getOverviewWaterVolumeChartConfig().trend;

  assert.equal(result.chartType, 'bar');
  assert.equal(result.unit, '万吨');
  assert.deepEqual(result.legend, ['取水量', '日供水能力']);
  assert.equal(result.data.length, 0);
});

test('overview water volume returns forecast chart config', () => {
  const result = getOverviewWaterVolumeChartConfig().forecast;

  assert.equal(result.chartType, 'bar');
  assert.equal(result.unit, '万吨');
  assert.deepEqual(result.legend, ['取水量', '日供水能力']);
  assert.equal(typeof result.capacityValue, 'number');
});

test('overview water volume exposes four metric blocks', () => {
  assert.equal(OVERVIEW_WATER_VOLUME_METRICS.length, 4);
  assert.equal(OVERVIEW_WATER_VOLUME_METRICS[0].title, '今日取水量');
  assert.equal(OVERVIEW_WATER_VOLUME_METRICS[3].title, '近30天日均供水量');
});

test('overview water volume builds metrics from realtime api payload', () => {
  const result = buildOverviewWaterVolumeMetrics({
    todayIntakeVolume: 12.3,
    todaySupplyVolume: 45.678,
    yesterdaySamePeriodSupply: '9',
    averageDailySupply30Days: null,
    inTotalUnit: '万吨',
    outTotalUnit: 'm3',
  });

  assert.equal(result[0].value, '12.30');
  assert.equal(result[0].unit, '（万吨）');
  assert.equal(result[1].value, '9.00');
  assert.equal(result[1].unit, '（m3）');
  assert.equal(result[2].value, '45.68');
  assert.equal(result[3].value, '-');
});

test('overview water volume builds realtime middle trend data from yesterday and today payloads', () => {
  const result = buildOverviewWaterVolumeRealtimeTrendData({
    yesterdayData: [
      { timeDesc: '2026-07-01 00:00:00', value: '10', unit: '万吨' },
      { timeDesc: '2026-07-01 08:00:00', value: '12', unit: '万吨' },
    ],
    todayData: [
      { timeDesc: '2026-07-02 04:00:00', value: '11', unit: '万吨' },
      { timeDesc: '2026-07-02 08:00:00', value: '13', unit: '万吨' },
    ],
  });

  assert.equal(result.unit, '万吨');
  assert.deepEqual(result.data[0], [
    { name: '00:00', value: 10 },
    { name: '04:00', value: null },
    { name: '08:00', value: 12 },
  ]);
  assert.deepEqual(result.data[1], [
    { name: '00:00', value: null },
    { name: '04:00', value: 11 },
    { name: '08:00', value: 13 },
  ]);
});

test('overview water volume builds trend query params for year', () => {
  const result = getOverviewWaterVolumeTrendQueryParams({
    picker: 'year',
    date: dayjs('2025-07-02 12:00:00'),
  });

  assert.deepEqual(result, {
    waterPlantFacilityIds: [],
    startDate: '2025-01-01 00:00:00',
    endDate: '2025-12-31 23:59:59',
  });
});

test('overview water volume builds prediction query params from now -20d to now +7d', () => {
  const result = getOverviewWaterVolumePredictionQueryParams(dayjs('2026-07-02 19:53:51'));

  assert.deepEqual(result, {
    waterPlantFacilityIds: [],
    startDate: '2026-06-12 19:53:51',
    endDate: '2026-07-09 19:53:51',
  });
});

test('overview water volume builds trend query params for month', () => {
  const result = getOverviewWaterVolumeTrendQueryParams({
    picker: 'month',
    date: dayjs('2025-07-02 12:00:00'),
  });

  assert.deepEqual(result, {
    waterPlantFacilityIds: [],
    startDate: '2025-07-01 00:00:00',
    endDate: '2025-07-31 23:59:59',
  });
});

test('overview water volume builds trend query params for day', () => {
  const result = getOverviewWaterVolumeTrendQueryParams({
    picker: 'day',
    date: dayjs('2025-07-02 12:00:00'),
  });

  assert.deepEqual(result, {
    waterPlantFacilityIds: [],
    startDate: '2025-07-02 00:00:00',
    endDate: '2025-07-02 23:59:59',
  });
});

test('overview water volume builds board trend data from api payload', () => {
  const result = buildOverviewWaterVolumeBoardTrendData(
    {
      dailySupplyCapacity: '110',
      trend: [
        { statisticsTime: '2025-01-01 00:00:00', trend: '10', unit: '万吨' },
        { statisticsTime: '2025-02-01 00:00:00', trend: '12', unit: '万吨' },
      ],
    },
    'year',
  );

  assert.equal(result.unit, '万吨');
  assert.equal(result.capacityValue, 110);
  assert.deepEqual(result.data, [[
    { name: '01-01', value: 10 },
    { name: '02-01', value: 12 },
  ]]);
});

test('overview water volume builds board trend data from trend object map', () => {
  const result = buildOverviewWaterVolumeBoardTrendData(
    {
      dailySupplyCapacity: 100,
      trend: {
        '2025-01': null,
        '2025-10': 19.12,
        '2025-11': 19.07,
        '2025-12': 22.03,
      },
      outTotalUnit: '万吨',
    },
    'year',
  );

  assert.equal(result.capacityValue, 100);
  assert.deepEqual(result.data, [[
    { name: '2025-01', value: null },
    { name: '2025-10', value: 19.12 },
    { name: '2025-11', value: 19.07 },
    { name: '2025-12', value: 22.03 },
  ]]);
});

test('overview water volume builds board trend data with yyyy-mm-dd labels in month mode', () => {
  const result = buildOverviewWaterVolumeBoardTrendData(
    {
      dailySupplyCapacity: 100,
      trend: {
        '2025-07-01': 11,
        '2025-07-02': 12,
      },
    },
    'month',
  );

  assert.deepEqual(result.data, [[
    { name: '2025-07-01', value: 11 },
    { name: '2025-07-02', value: 12 },
  ]]);
});

test('overview water volume builds prediction data from trend object map', () => {
  const result = buildOverviewWaterVolumePredictionData({
    dailySupplyCapacity: 100,
    outTotalUnit: '万吨',
    trend: {
      '2026-06-12': 11,
      '2026-07-09': 12,
    },
  });

  assert.equal(result.capacityValue, 100);
  assert.equal(result.unit, '万吨');
  assert.deepEqual(result.data, [
    { name: '2026-06-12', value: 11 },
    { name: '2026-07-09', value: 12 },
  ]);
});
