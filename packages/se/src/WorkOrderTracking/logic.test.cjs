const assert = require('assert');
const fs = require('fs');
const path = require('path');

const logicPath = path.join(__dirname, 'logic.js');
const source = fs
  .readFileSync(logicPath, 'utf8')
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ');

const moduleFactory = new Function(
  `${source}
return {
  WORK_ORDER_TRACKING_TITLE,
  DEFAULT_WORK_ORDER_TRACKING_PAGE_SIZE,
  DEFAULT_WORK_ORDER_TRACKING_SCROLL_STEP,
  DEFAULT_WORK_ORDER_TRACKING_SCROLL_INTERVAL,
  DEFAULT_WORK_ORDER_TRACKING_ITEMS,
  normalizeWorkOrderTrackingItems,
  normalizeWorkOrderTrackingPage,
  getWorkOrderTrackingTotalPages,
  resolveWorkOrderTrackingDetailId,
};`,
);

const logic = moduleFactory();

assert.strictEqual(logic.WORK_ORDER_TRACKING_TITLE, '工单追踪');
assert.strictEqual(logic.DEFAULT_WORK_ORDER_TRACKING_PAGE_SIZE, 8);
assert.strictEqual(logic.DEFAULT_WORK_ORDER_TRACKING_ITEMS.length, 8);

const defaults = logic.normalizeWorkOrderTrackingItems();
assert.strictEqual(defaults.length, 8);
assert.strictEqual(defaults[0].time, '2026-06-01  10:01:01');
assert.deepStrictEqual(defaults[0].items, [
  { label: '类别', value: '用户求助/庭院管道漏水' },
  { label: '来电电话', value: '152****2566' },
  { label: '备注', value: '易家村靠近侏罗纪大街边有主管漏水' },
]);

const custom = logic.normalizeWorkOrderTrackingItems([
  {
    id: 7,
    datetime: '2026-07-08 12:00:00',
    type: '服务咨询/水压',
    callPhone: '138****0000',
    description: '用户咨询水压问题',
  },
]);

assert.deepStrictEqual(custom, [
  {
    id: 7,
    datetime: '2026-07-08 12:00:00',
    type: '服务咨询/水压',
    callPhone: '138****0000',
    description: '用户咨询水压问题',
    key: '7',
    time: '2026-07-08 12:00:00',
    items: [
      { label: '类别', value: '服务咨询/水压' },
      { label: '来电电话', value: '138****0000' },
      { label: '备注', value: '用户咨询水压问题' },
    ],
  },
]);

const falsyButValid = logic.normalizeWorkOrderTrackingItems([
  {
    id: 0,
    time: 0,
    category: 0,
    phone: 0,
    remark: 0,
  },
  {
    id: false,
    time: false,
    category: false,
    phone: false,
    remark: false,
  },
]);

assert.strictEqual(falsyButValid[0].key, '0');
assert.strictEqual(falsyButValid[0].time, '0');
assert.deepStrictEqual(falsyButValid[0].items, [
  { label: '类别', value: '0' },
  { label: '来电电话', value: '0' },
  { label: '备注', value: '0' },
]);
assert.strictEqual(falsyButValid[1].key, 'false');
assert.strictEqual(falsyButValid[1].time, 'false');
assert.deepStrictEqual(falsyButValid[1].items, [
  { label: '类别', value: 'false' },
  { label: '来电电话', value: 'false' },
  { label: '备注', value: 'false' },
]);

assert.deepStrictEqual(logic.normalizeWorkOrderTrackingItems(null), []);
assert.deepStrictEqual(
  logic.normalizeWorkOrderTrackingItems([{ key: 'raw', items: [{ label: 'A', value: 'B' }] }])[0].items,
  [{ label: 'A', value: 'B' }],
);
assert.strictEqual(logic.normalizeWorkOrderTrackingItems([null])[0].key, 'work-order-1');

const moreThanDefaultLength = logic.normalizeWorkOrderTrackingItems(Array.from({ length: 10 }).map(() => ({})));
assert.deepStrictEqual(
  moreThanDefaultLength.map((item) => item.key),
  [
    'work-order-1',
    'work-order-2',
    'work-order-3',
    'work-order-4',
    'work-order-5',
    'work-order-6',
    'work-order-7',
    'work-order-8',
    'work-order-9',
    'work-order-10',
  ],
);
assert.deepStrictEqual(
  logic.normalizeWorkOrderTrackingItems([
    { key: 'same' },
    { key: 'same' },
    {},
    { id: 'work-order-3' },
  ]).map((item) => item.key),
  ['same', 'same-1', 'work-order-3', 'work-order-3-1'],
);

const workOrderRows = logic.normalizeWorkOrderTrackingItems([
  {
    id: 'backend-id',
    workId: 'work-id',
    processNo: 'WO-001',
    processStartTime: '2026-07-09 09:30:00',
    callReflectType: '用户求助/供水咨询',
    callIncomingMobile: '13900000000',
    callMemo: '用户反馈水压偏低',
  },
  {
    workId: 'work-id-2',
    callHappenedTime: '2026-07-09 10:00:00',
    callContactsMobile: '13800000000',
    callDetail: '联系人描述',
    callReflectContent: '备用内容',
  },
]);

assert.strictEqual(workOrderRows[0].key, 'backend-id');
assert.strictEqual(workOrderRows[0].time, '2026-07-09 09:30:00');
assert.deepStrictEqual(workOrderRows[0].items, [
  { label: '类别', value: '用户求助/供水咨询' },
  { label: '来电电话', value: '13900000000' },
  { label: '备注', value: '用户反馈水压偏低' },
]);
assert.strictEqual(workOrderRows[1].key, 'work-id-2');
assert.strictEqual(workOrderRows[1].time, '2026-07-09 10:00:00');
assert.deepStrictEqual(workOrderRows[1].items, [
  { label: '类别', value: '用户求助/庭院管道漏水' },
  { label: '来电电话', value: '13800000000' },
  { label: '备注', value: '联系人描述' },
]);

const page = logic.normalizeWorkOrderTrackingPage(
  {
    rows: [
      {
        processNo: 'WO-002',
        processStartTime: '2026-07-09 11:00:00',
        callReflectType: '报修',
        callContactsMobile: '13700000000',
        callReflectContent: '管道报修',
      },
    ],
    total: '16',
  },
  { page: 1, size: 8 },
);

assert.strictEqual(page.page, 1);
assert.strictEqual(page.size, 8);
assert.strictEqual(page.total, 16);
assert.strictEqual(page.rows.length, 1);
assert.strictEqual(page.rows[0].key, 'WO-002');
assert.deepStrictEqual(page.rows[0].items, [
  { label: '类别', value: '报修' },
  { label: '来电电话', value: '13700000000' },
  { label: '备注', value: '管道报修' },
]);

const malformedPage = logic.normalizeWorkOrderTrackingPage(null, { page: 'bad', size: 'bad' });
assert.deepStrictEqual(malformedPage, {
  page: 0,
  size: 8,
  total: 0,
  rows: [],
});

const nullTotalPage = logic.normalizeWorkOrderTrackingPage(
  {
    rows: [{ processNo: 'WO-003' }],
    total: null,
  },
  { page: 0, size: 8 },
);
assert.strictEqual(nullTotalPage.total, 1);

const decimalPage = logic.normalizeWorkOrderTrackingPage(
  {
    rows: [],
    total: 1.5,
  },
  { page: 0.5, size: 8.2 },
);
assert.strictEqual(decimalPage.page, 0);
assert.strictEqual(decimalPage.size, 8);
assert.strictEqual(decimalPage.total, 0);

assert.strictEqual(logic.getWorkOrderTrackingTotalPages(16, 8), 2);
assert.strictEqual(logic.getWorkOrderTrackingTotalPages(17, 8), 3);
assert.strictEqual(logic.getWorkOrderTrackingTotalPages(0, 8), 1);
assert.strictEqual(logic.getWorkOrderTrackingTotalPages('bad', 8), 1);
assert.strictEqual(logic.resolveWorkOrderTrackingDetailId({ id: '1001' }), '1001');
assert.strictEqual(logic.resolveWorkOrderTrackingDetailId({ workId: '2002' }), '2002');
assert.strictEqual(logic.resolveWorkOrderTrackingDetailId({ processNo: 'WO-003' }), 'WO-003');
assert.strictEqual(logic.resolveWorkOrderTrackingDetailId({ key: 'work-order-1' }), undefined);
assert.strictEqual(logic.resolveWorkOrderTrackingDetailId(null), undefined);

assert.strictEqual(logic.DEFAULT_WORK_ORDER_TRACKING_SCROLL_STEP, 1);
assert.strictEqual(logic.DEFAULT_WORK_ORDER_TRACKING_SCROLL_INTERVAL, 60);

console.log('WorkOrderTracking logic tests passed');
