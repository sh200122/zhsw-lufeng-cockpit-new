import test from 'node:test';
import assert from 'node:assert/strict';

import {
  buildUserProfileBasicInforColumns,
  buildUserProfileBasicInforData,
  resolveLatestWaterUsageRecord,
  USER_PROFILE_BASIC_INFOR_COLUMNS,
} from '../src/UserProfileBasicInfor/logic.js';

test('user profile basic infor builds requested two-column order', () => {
  const result = buildUserProfileBasicInforColumns();

  assert.equal(result.length, 2);
  assert.deepEqual(
    result.map((column) => column.length),
    USER_PROFILE_BASIC_INFOR_COLUMNS.map((column) => column.length),
  );
  assert.deepEqual(result.map((column) => column.length), [5, 4]);
  assert.deepEqual(
    result[0].map((item) => item.label),
    ['户号', '用户地址', '用户类别', '止码', '表身码'],
  );
  assert.deepEqual(
    result[1].map((item) => item.label),
    ['户名', '水表状态', '上次抄表日', '水表口径'],
  );
});

test('resolveLatestWaterUsageRecord picks newest month row', () => {
  const result = resolveLatestWaterUsageRecord([
    { month: '2024-12', lastPeriodArrival: '99' },
    { month: '2025-02', lastPeriodArrival: '188' },
    { month: '2025-01', lastPeriodArrival: '120' },
  ]);

  assert.equal(result?.lastPeriodArrival, '188');
});

test('user profile basic infor maps api data and falls back to placeholder for nullish fields', () => {
  const result = buildUserProfileBasicInforData({
    user: {
      code: 'X001',
      name: '李四',
      userTypeStr: '企业',
      address: '',
    },
    meter: {
      code: null,
      model: 'DN25',
      meterStatusStr: '在线',
    },
    waterUsageRecord: {
      lastPeriodArrival: '1250',
      lastMeterReadingRate: null,
    },
  });

  assert.equal(result.accountNo, 'X001');
  assert.equal(result.customerName, '李四');
  assert.equal(result.address, '-');
  assert.equal(result.meterSerialNo, '-');
  assert.equal(result.meterCaliber, 'DN25');
  assert.equal(result.lastMeterReadingDate, '-');
});
