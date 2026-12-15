import test from 'node:test';
import assert from 'node:assert/strict';
import userWaterUsageTrendsLogic from '../src/UserWaterUsageTrends/logic.js';

const {
  buildUserWaterUsageTrendsData,
  buildUserWaterUsageTrendsRequestBody,
  formatUserWaterUsageTrendsRange,
  getDefaultUserWaterUsageTrendsRange,
} = userWaterUsageTrendsLogic;

test('user water usage trends default range covers 12 months', () => {
  const result = getDefaultUserWaterUsageTrendsRange(
    new Date('2026-12-15T08:00:00'),
  );

  assert.equal(result[0].format('YYYY-MM-DD'), '2026-01-01');
  assert.equal(result[1].format('YYYY-MM-DD'), '2026-12-31');
});

test('user water usage trends formats range and request body', () => {
  const range = [
    new Date('2026-01-01T00:00:00'),
    new Date('2026-12-31T23:59:59'),
  ];
  const body = buildUserWaterUsageTrendsRequestBody(range);

  assert.equal(formatUserWaterUsageTrendsRange(range), '2026-01 ~2026-12');
  assert.deepEqual(body, {
    startTime: '2026-01-01 00:00:00',
    endTime: '2026-12-31 23:59:59',
  });
});

test('user water usage trends builds dynamic legends and chart values from meter reading water', () => {
  const result = buildUserWaterUsageTrendsData({
    range: [
      new Date('2026-01-01T00:00:00'),
      new Date('2026-03-31T23:59:59'),
    ],
    rows: [
      {
        month: '2026-01',
        userType: '1',
        userTypeStr: '工业用水户',
        reliefWater: 2.0,
        meter_reading_water: 12,
      },
      {
        month: '2026-03',
        userType: '1',
        userTypeStr: '工业用水户',
        reliefWater: 3.5,
        meter_reading_water: 13.5,
      },
      {
        month: '2026-02',
        userType: '9',
        userTypeStr: '商业用水户',
        reliefWater: 1.25,
        meterReadingWater: 11.25,
      },
    ],
  });

  assert.deepEqual(
    result.legends.map((item) => item.label),
    ['工业用水户', '商业用水户'],
  );
  assert.deepEqual(result.xAxis, ['2026-01', '2026-02', '2026-03']);
  assert.deepEqual(result.xAxisLabels, ['2026-01', '2026-02', '2026-03']);
  assert.deepEqual(
    result.chartData[0].map((item) => item.value),
    [12, 0, 13.5],
  );
  assert.deepEqual(
    result.chartData[1].map((item) => item.value),
    [0, 11.25, 0],
  );
  assert.deepEqual(
    result.chartData[0].map((item) => item.name),
    ['2026-01', '2026-02', '2026-03'],
  );
  assert.equal(result.reduction.value, '7');
  assert.equal(result.hasData, true);
  assert.equal(result.yAxisMax, 20);
});

test('user water usage trends keeps tooltip month data while sparsifying long-range x-axis labels', () => {
  const result = buildUserWaterUsageTrendsData({
    range: [
      new Date('2025-08-01T00:00:00'),
      new Date('2026-07-31T23:59:59'),
    ],
    rows: [
      {
        month: '2025-12',
        userType: '1',
        userTypeStr: '工业用水户',
        reliefWater: 21.8,
        meterReadingWater: 21.8,
      },
    ],
  });

  assert.equal(result.chartData[0][0].name, '2025-08');
  assert.equal(result.chartData[0][1].name, '2025-09');
  assert.equal(result.chartData[0][11].name, '2026-07');
  assert.equal(result.xAxisLabels[0], '2025-08');
  assert.equal(result.xAxisLabels[1], '');
  assert.equal(result.xAxisLabels[11], '2026-07');
  assert.equal(result.yAxisMax, 40);
});

test('user water usage trends falls back to empty state data without fake series', () => {
  const result = buildUserWaterUsageTrendsData({
    range: [
      new Date('2026-01-01T00:00:00'),
      new Date('2026-03-31T23:59:59'),
    ],
    rows: [],
  });

  assert.equal(result.hasData, false);
  assert.deepEqual(result.legends, []);
  assert.deepEqual(result.chartData, []);
  assert.equal(result.reduction.value, null);
});
