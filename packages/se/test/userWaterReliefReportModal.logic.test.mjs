import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildUserWaterReliefReportColumns,
  buildUserWaterReliefReportPageRequest,
  normalizeUserWaterReliefReportRows,
  USER_WATER_RELIEF_REPORT_MODAL_PAGE_SIZE,
} from '../src/UserWaterReliefReportModal/logic.js';

test('user water relief report builds page request from date range', () => {
  const result = buildUserWaterReliefReportPageRequest({
    page: 2,
    pageSize: 20,
    dateRange: ['2026-04-01', '2026-05-31'],
  });

  assert.deepEqual(result, {
    query: {
      page: 1,
      size: 20,
    },
    body: {
      receivableDateStart: '2026-04-01',
      receivableDateEnd: '2026-05-31',
    },
  });
});

test('user water relief report request falls back to default page size', () => {
  const result = buildUserWaterReliefReportPageRequest({
    dateRange: [],
  });

  assert.equal(result.query.page, 0);
  assert.equal(result.query.size, USER_WATER_RELIEF_REPORT_MODAL_PAGE_SIZE);
  assert.equal(result.body.receivableDateStart, undefined);
  assert.equal(result.body.receivableDateEnd, undefined);
});

test('user water relief report normalizes rows and placeholders', () => {
  const result = normalizeUserWaterReliefReportRows([
    {
      userCode: '12367',
      userName: '罗来康',
      userAddress: '滨河小区4-1-102',
      receivableMonth: '2026.04',
      receivableDate: '2026-04-03',
      meterReadingWater: 6,
      reliefWater: 3,
      billableWater: 3,
    },
    {
      userCode: '',
      userName: null,
      userAddress: undefined,
      receivableMonth: '',
      receivableDate: '',
      meterReadingWater: '',
      reliefWater: null,
      billableWater: undefined,
    },
  ]);

  assert.equal(result[0].userCode, '12367');
  assert.equal(result[0].meterReadingWater, '6');
  assert.equal(result[0].receivableDate, '2026-04-03');
  assert.equal(result[1].userCode, '--');
  assert.equal(result[1].userName, '--');
  assert.equal(result[1].meterReadingWater, '--');
  assert.equal(result[1].reliefWater, '--');
});

test('user water relief report builds screenshot-aligned columns', () => {
  const result = buildUserWaterReliefReportColumns(3, 10);

  assert.deepEqual(
    result.map((item) => item.title),
    ['序号', '用户编号', '用户名称', '用户地址', '应收月份', '应收日期', '抄表水量', '减免水量', '计费水量'],
  );
  assert.equal(result[0].render(null, null, 0), 21);
});
