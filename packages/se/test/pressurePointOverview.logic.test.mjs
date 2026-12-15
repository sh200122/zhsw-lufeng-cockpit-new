import test from 'node:test';
import assert from 'node:assert/strict';

import { buildPressurePointOverviewData } from '../src/PressurePointOverview/logic.js';

test('buildPressurePointOverviewData maps statistic fields into left right and center sections', () => {
  const result = buildPressurePointOverviewData({
    pressureStandardNum: 135,
    pressureChangeNum: 29,
    offlineNum: 8,
    pressureAlarmNum: 3,
    totalFacilityNum: 68,
  });

  assert.deepEqual(result, {
    leftItems: [
      { key: 'target', label: '压力达标', value: 135, unit: '个', theme: 'blue', icon: 'yldb' },
      { key: 'offline', label: '设备离线', value: 8, unit: '个', theme: 'gray', icon: 'sblx' },
    ],
    rightItems: [
      { key: 'fluctuation', label: '压力波动', value: 29, unit: '个', theme: 'orange', icon: 'ylbd' },
      { key: 'alarm', label: '压力报警', value: 3, unit: '个', theme: 'red', icon: 'ylbj' },
    ],
    totalFacilityNum: 68,
  });
});

test('buildPressurePointOverviewData falls back to placeholders when statistic fields are missing', () => {
  const result = buildPressurePointOverviewData({});

  assert.equal(result.leftItems[0].value, '-');
  assert.equal(result.leftItems[1].value, '-');
  assert.equal(result.rightItems[0].value, '-');
  assert.equal(result.rightItems[1].value, '-');
  assert.equal(result.totalFacilityNum, '-');
});
