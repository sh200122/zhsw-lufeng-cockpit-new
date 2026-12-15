const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const logicPath = path.join(__dirname, 'logic.js');
const source = fs
  .readFileSync(logicPath, 'utf8')
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ');

const moduleFactory = new Function(
  `${source}
return {
  LEAKAGE_CONTROL_WORK_SIZE,
  DEFAULT_LEAKAGE_CONTROL_WORK_MODEL,
  normalizeLeakageControlWorkModel,
  buildLeakageControlWorkCardProps,
  buildLeakageControlWorkStatisticsQuery,
  buildLeakageControlWorkOrderPageQuery,
  normalizeLeakageControlWorkMetrics,
  normalizeLeakageControlWorkOrderRows,
  normalizeLeakageControlWorkOrderPage,
  buildLeakageControlWorkModelFromApi,
  buildLeakageControlWorkHistoryCaseUrl,
  resolveLeakageControlWorkOrderDetailId,
  buildLeakageControlWorkMonthTimeRange,
  resolveLeakageControlWorkMonthValue,
};`,
);

const logic = moduleFactory();

assert.deepStrictEqual(logic.LEAKAGE_CONTROL_WORK_SIZE, {
  width: 402,
  height: 433,
});

assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.title, '漏损控制工作');
assert.deepStrictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.sectionTitles, {
  metrics: '管网维修',
  workOrders: '管网维修工单',
});
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.metrics.length, 2);
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.metrics[0].label, '累计使用物资');
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.metrics[0].value, 9521);
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.metrics[0].unit, '种');
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.metrics[0].theme, 'blue');
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.metrics[0].icon, 'ljsywz');
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.metrics[1].label, '累计使用物资金额');
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.metrics[1].value, 19265);
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.metrics[1].unit, '元');
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.metrics[1].theme, 'cyan');
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.metrics[1].icon, 'ljsywzje');

assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.workOrders.length, 2);
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.workOrders[0].theme, 'incomplete');
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.workOrders[0].statusLabel, '未完成');
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.workOrders[1].theme, 'completed');
assert.strictEqual(logic.DEFAULT_LEAKAGE_CONTROL_WORK_MODEL.workOrders[1].statusLabel, '已完成');

const normalized = logic.normalizeLeakageControlWorkModel({
  title: '自定义标题',
  metrics: [
    {
      label: '自定义指标',
      value: 0,
      unit: 0,
      theme: 'gold',
      icon: 'wc',
    },
  ],
  workOrders: [
    {
      key: 'custom',
      time: 0,
      theme: 'done',
      category: 0,
      description: 0,
      statusLabel: '已办结',
    },
  ],
});

assert.strictEqual(normalized.title, '自定义标题');
assert.strictEqual(normalized.metrics.length, 2);
assert.deepStrictEqual(normalized.metrics[0], {
  key: 'metric-1',
  label: '自定义指标',
  value: 0,
  unit: 0,
  theme: 'gold',
  icon: 'wc',
  iconSrc: undefined,
});
assert.strictEqual(normalized.metrics[1].label, '累计使用物资金额');
assert.strictEqual(normalized.workOrders.length, 1);
assert.strictEqual(normalized.workOrders[0].key, 'custom');
assert.strictEqual(normalized.workOrders[0].time, 0);
assert.strictEqual(normalized.workOrders[0].theme, 'completed');
assert.strictEqual(normalized.workOrders[0].category, 0);
assert.strictEqual(normalized.workOrders[0].description, 0);
assert.strictEqual(normalized.workOrders[0].statusLabel, '已办结');

const cardProps = logic.buildLeakageControlWorkCardProps({
  time: '2026-07-09 12:00:00',
  theme: 'unfinished',
  category: '抢修',
  description: '测试描述',
});

assert.deepStrictEqual(cardProps, {
  time: '2026-07-09 12:00:00',
  theme: 'incomplete',
  category: '抢修',
  description: '测试描述',
});

const cardPropsWithFallback = logic.buildLeakageControlWorkCardProps({
  theme: 'bad-theme',
  category: null,
  description: undefined,
});

assert.deepStrictEqual(cardPropsWithFallback, {
  time: '2026-05-01 18:05:01',
  theme: 'incomplete',
  category: '-',
  description: '-',
});

assert.deepStrictEqual(logic.buildLeakageControlWorkStatisticsQuery({
  now: '2026-07-10T12:00:00',
}), {
  startTime: '2025-07-10',
  endTime: '2026-07-10',
});

assert.deepStrictEqual(logic.buildLeakageControlWorkStatisticsQuery({
  monthValue: '2026-07-01',
}), {
  startTime: '2026-06-30 00:00:00',
  endTime: '2026-07-31 23:59:59',
});

assert.deepStrictEqual(logic.buildLeakageControlWorkOrderPageQuery({
  now: '2026-07-10T12:00:00',
}), {
  reportDateStart: '2026-07-04',
  reportDateEnd: '2026-07-10',
  processDefinitionKey: 'qwx_case_process',
  page: 0,
  size: 20,
});

assert.deepStrictEqual(logic.buildLeakageControlWorkOrderPageQuery({
  monthValue: '2026-07-01',
}), {
  reportDateStart: '2026-07-01',
  reportDateEnd: '2026-07-31',
  processDefinitionKey: 'qwx_case_process',
  page: 0,
  size: 20,
});

assert.deepStrictEqual(logic.buildLeakageControlWorkMonthTimeRange('2026-07-01'), {
  startTime: '2026-06-30 00:00:00',
  endTime: '2026-07-31 23:59:59',
  reportDateStart: '2026-07-01',
  reportDateEnd: '2026-07-31',
});

assert.deepStrictEqual(logic.normalizeLeakageControlWorkMetrics({
  totalMaterialCount: '10427.5',
  totalMaterialAmount: 1933506.015,
}).map(({ label, value, unit }) => ({ label, value, unit })), [
  { label: '累计使用物资', value: 10427.5, unit: '种' },
  { label: '累计使用物资金额', value: 193.35, unit: '万元' },
]);

assert.deepStrictEqual(logic.normalizeLeakageControlWorkOrderRows([
  {
    id: '1',
    reportTimeStr: '2026-07-10 17:04:02',
    status: 4,
    statusStr: '待维修',
    eventAndComponentManageName: '自定义-管网维修-管网渗漏',
    address: '云南省楚雄彝族自治州禄丰市金山镇',
  },
  {
    id: '2',
    reportTime: '2026-07-10 16:56:58',
    status: 9,
    subClassName: '管网渗漏',
    caseDesc: '已处理',
  },
]).map(({ key, time, theme, category, description, statusLabel }) => ({
  key,
  time,
  theme,
  category,
  description,
  statusLabel,
})), [
  {
    key: '1',
    time: '2026-07-10 17:04:02',
    theme: 'incomplete',
    category: '自定义-管网维修-管网渗漏',
    description: '-',
    statusLabel: '待维修',
  },
  {
    key: '2',
    time: '2026-07-10 16:56:58',
    theme: 'completed',
    category: '管网渗漏',
    description: '已处理',
    statusLabel: '已完成',
  },
]);

assert.strictEqual(logic.buildLeakageControlWorkModelFromApi({
  statistics: {
    totalMaterialCount: 1,
    totalMaterialAmount: 2,
  },
  workOrderRows: [],
}).workOrders.length, 0);

assert.strictEqual(
  logic.normalizeLeakageControlWorkOrderRows(
    Array.from({ length: 15 }).map((_, index) => ({
      id: String(index + 1),
      status: 9,
    })),
  ).length,
  15,
);

assert.deepStrictEqual(logic.normalizeLeakageControlWorkOrderPage({
  rows: [{ id: '1' }],
  total: 12,
}, { page: 1, size: 20 }), {
  page: 1,
  size: 20,
  total: 12,
  rows: [{ id: '1' }],
});

assert.strictEqual(
  logic.resolveLeakageControlWorkOrderDetailId({ id: 'd4d4fcc047024aa3817644fb51d1422b' }),
  'd4d4fcc047024aa3817644fb51d1422b',
);
assert.strictEqual(logic.resolveLeakageControlWorkOrderDetailId({ key: 'work-order-1' }), undefined);
assert.strictEqual(
  logic.buildLeakageControlWorkHistoryCaseUrl({
    id: 'd4d4fcc047024aa3817644fb51d1422b',
    baseUrl: 'http://example.com',
  }),
  'http://example.com/zhxt/#/historyCaseModal?processDefinitionKey=qwx_case_process&id=d4d4fcc047024aa3817644fb51d1422b&theme=dark',
);

console.log('LeakageControlWork logic tests passed');
