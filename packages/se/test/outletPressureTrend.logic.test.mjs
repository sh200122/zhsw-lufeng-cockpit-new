import test from 'node:test';
import assert from 'node:assert/strict';
import dayjs from 'dayjs';

import {
  OUTLET_PRESSURE_TREND_PERIOD_ITEMS,
  OUTLET_PRESSURE_TREND_LEGEND,
  OUTLET_PRESSURE_TREND_DEFAULT_POINT_OPTIONS,
  shouldShowOutletPressureTrendRange,
  getOutletPressureTrendQueryParams,
  getOutletPressureTrendRangeConfigQueryParams,
  normalizeOutletPressureTrendSeries,
  buildOutletPressureTrendChartData,
  buildOutletPressureTrendTableData,
  buildOutletPressureTrendPointOptions,
  resolveOutletPressureAlarmThreshold,
  resolveOutletPressureRangeConfig,
} from '../src/OutletPressureTrend/logic.js';

test('outlet pressure trend exposes expected period items', () => {
  assert.deepEqual(OUTLET_PRESSURE_TREND_PERIOD_ITEMS, [
    { key: 'today', label: '今日' },
    { key: 'week', label: '近7日' },
    { key: 'custom', label: '自定义' },
  ]);
});

test('outlet pressure trend exposes expected legends and point options', () => {
  assert.deepEqual(OUTLET_PRESSURE_TREND_LEGEND, ['出水压力', '正常压力范围', '报警阈值']);
  assert.deepEqual(OUTLET_PRESSURE_TREND_DEFAULT_POINT_OPTIONS, [
    { key: 'w_pressure_out', label: '出水压力' },
  ]);
});

test('outlet pressure trend only shows range picker in custom mode', () => {
  assert.equal(shouldShowOutletPressureTrendRange('today'), false);
  assert.equal(shouldShowOutletPressureTrendRange('week'), false);
  assert.equal(shouldShowOutletPressureTrendRange('custom'), true);
});

test('outlet pressure trend builds realtime eCharts query params for week', () => {
  const result = getOutletPressureTrendQueryParams({
    period: 'week',
    monitorItemCode: 'w_pressure_out',
    now: dayjs('2026-07-03 12:00:00'),
  });

  assert.deepEqual(result, {
    facilityIds: '152484172605782028',
    collectFrequency: 'realtime',
    monitorItemCode: 'w_pressure_out',
    startTime: '2026-06-27 00:00:00',
    endTime: '2026-07-03 23:59:59',
  });
});

test('outlet pressure trend builds realtime eCharts query params for today', () => {
  const result = getOutletPressureTrendQueryParams({
    period: 'today',
    monitorItemCode: 'w_pressure_out',
    now: dayjs('2026-07-03 12:00:00'),
  });

  assert.equal(result.startTime, '2026-07-03 00:00:00');
  assert.equal(result.endTime, '2026-07-03 23:59:59');
});

test('outlet pressure trend builds range config query params', () => {
  const result = getOutletPressureTrendRangeConfigQueryParams({
    monitorItemCode: 'w_pressure_out',
  });

  assert.deepEqual(result, {
    query: {
      page: 0,
      size: 10,
    },
    body: {
      facilityId: '152484172605782028',
      monitorItemCode: 'w_pressure_out',
    },
  });
});

test('outlet pressure trend uses custom facilityId when provided', () => {
  const result = getOutletPressureTrendQueryParams({
    period: 'week',
    monitorItemCode: 'w_pressure_out',
    facilityId: 'facility-001',
    now: dayjs('2026-07-03 12:00:00'),
  });

  assert.equal(result.facilityIds, 'facility-001');

  const rangeConfig = getOutletPressureTrendRangeConfigQueryParams({
    monitorItemCode: 'w_pressure_out',
    facilityId: 'facility-001',
  });

  assert.equal(rangeConfig.body.facilityId, 'facility-001');
});

test('outlet pressure trend normalizes eCharts series data', () => {
  const result = normalizeOutletPressureTrendSeries([
    {
      unit: 'MPa',
      factorAlarmRuleDetails: [
        {
          params: [0.2],
        },
      ],
      values: [
        { x: '2026-06-27 00:00:00', y: 0.16 },
        { x: '2026-06-28 00:00:00', yformat: 0.28 },
      ],
    },
  ], {
    period: 'week',
  });

  assert.equal(result.unit, 'MPa');
  assert.equal(result.alarmUpper, 0.2);
  assert.equal(result.alarmLower, null);
  assert.deepEqual(result.points, [
    { rawTime: '2026-06-27 00:00:00', name: '2026-06-27 00:00:00', value: 0.16 },
    { rawTime: '2026-06-28 00:00:00', name: '2026-06-28 00:00:00', value: 0.28 },
  ]);
});

test('outlet pressure trend only resolves alarm value from first series alarm rule detail params', () => {
  const result = normalizeOutletPressureTrendSeries([
    {
      unit: 'MPa',
      factorAlarmRuleDetails: [
        {
          params: [0.2],
        },
      ],
      values: [
        {
          x: '2026-06-27 00:00:00',
          y: 0.16,
        },
      ],
    },
    {
      unit: 'MPa',
      factorAlarmRuleDetails: [
        {
          params: [0.8],
        },
      ],
      values: [
        {
          x: '2026-06-28 00:00:00',
          y: 0.18,
        },
      ],
    },
  ], {
    period: 'week',
  });

  assert.equal(result.alarmUpper, 0.2);
  assert.equal(result.alarmLower, null);
});

test('outlet pressure trend builds threshold chart config from raw values', () => {
  const result = buildOutletPressureTrendChartData({
    points: [
      { name: '06-01', value: 21.5 },
      { name: '06-02', value: 26 },
    ],
    unit: 'MPa',
    rangeMin: 12,
    rangeMax: 34,
    alarmUpper: 37,
    alarmLower: 0.2,
    yAxisMax: 40,
  });

  assert.equal(result.unit, 'MPa');
  assert.equal(result.rangeMin, 12);
  assert.equal(result.rangeMax, 34);
  assert.equal(result.alarmValue, 37);
  assert.equal(result.alarmUpper, 37);
  assert.equal(result.alarmLower, 0.2);
  assert.equal(result.yAxisMax, 40);
  assert.deepEqual(result.data, [
    { name: '06-01', value: 21.5 },
    { name: '06-02', value: 26 },
  ]);
});

test('outlet pressure trend does not fallback alarm value to 37 when api value is null', () => {
  const result = buildOutletPressureTrendChartData({
    points: [{ name: '06-01', value: 0.15 }],
    unit: 'MPa',
    rangeMin: null,
    rangeMax: null,
    alarmValue: null,
    yAxisMax: null,
  });

  assert.equal(result.alarmValue, null);
  assert.equal(result.yAxisMax, 0.3);
});

test('outlet pressure trend builds table rows for list view', () => {
  const result = buildOutletPressureTrendTableData({
    points: [
      {
        time: '2026-07-03 00:02:50',
        value: 0.16,
        rangeText: '--',
        alarmUpper: '-',
        alarmLower: 0.2,
      },
      {
        time: '2026-07-03 00:18:00',
        value: 0.28,
        rangeText: '--',
        alarmUpper: '-',
        alarmLower: 0.2,
      },
    ],
    rangeMin: 12,
    rangeMax: 34,
    alarmUpper: 37,
    alarmLower: 0.2,
  });

  assert.equal(result.length, 2);
  assert.equal(result[0].index, 1);
  assert.equal(result[0].time, '2026-07-03 00:02:50');
  assert.equal(result[0].value, '0.16');
  assert.equal(result[0].rangeText, '12~34');
  assert.equal(result[0].alarmUpper, '37');
  assert.equal(result[0].alarmLower, '0.2');
});

test('outlet pressure trend builds point options from realtime factor rows', () => {
  const result = buildOutletPressureTrendPointOptions([
    { monitorTypeCode: 'w_pressure', monitorItemCode: 'w_pressure_out', monitorItemName: '出水压力' },
    { monitorTypeCode: 'w_flow', monitorItemCode: 'w_flow_now', monitorItemName: '瞬时流量' },
    { monitorTypeCode: 'w_pressure', monitorItemCode: 'w_pressure_out', monitorItemName: '出水压力' },
  ]);

  assert.deepEqual(result, [
    { key: 'w_pressure_out', label: '出水压力' },
  ]);
});

test('outlet pressure trend resolves upper threshold when op is > or >=', () => {
  const result = resolveOutletPressureAlarmThreshold({
    factorAlarmRuleDetails: [
      {
        params: [0.2],
        op: '>=',
      },
    ],
  });

  assert.deepEqual(result, {
    alarmUpper: 0.2,
    alarmLower: null,
  });
});

test('outlet pressure trend resolves lower threshold when op is < or <=', () => {
  const result = resolveOutletPressureAlarmThreshold({
    factorAlarmRuleDetails: [
      {
        params: [0.2],
        op: '<=',
      },
    ],
  });

  assert.deepEqual(result, {
    alarmUpper: null,
    alarmLower: 0.2,
  });
});

test('outlet pressure trend resolves both thresholds from first and second params when op is not compare', () => {
  const result = resolveOutletPressureAlarmThreshold({
    factorAlarmRuleDetails: [
      {
        params: [0.8, 0.2],
        op: '=',
      },
    ],
  });

  assert.deepEqual(result, {
    alarmUpper: 0.8,
    alarmLower: 0.2,
  });
});

test('outlet pressure trend resolves pass range from first range config row', () => {
  const result = resolveOutletPressureRangeConfig([
    {
      passRangeGe: 0.1,
      passRangeLe: 0.3,
    },
  ]);

  assert.deepEqual(result, {
    rangeMin: 0.1,
    rangeMax: 0.3,
  });
});
