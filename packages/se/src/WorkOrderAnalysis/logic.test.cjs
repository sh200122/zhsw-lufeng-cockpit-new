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
  WORK_ORDER_ANALYSIS_TITLE,
  WORK_ORDER_ANALYSIS_SOURCE_TITLE,
  WORK_ORDER_ANALYSIS_HIGH_FREQUENCY_TITLE,
  WORK_ORDER_ANALYSIS_TOTAL_LABEL,
  WORK_ORDER_ANALYSIS_DEFAULT_PICKER,
  WORK_ORDER_ANALYSIS_DEFAULT_MONTH,
  WORK_ORDER_ANALYSIS_DISPLAY_TOTAL,
  WORK_ORDER_ANALYSIS_PICKER_OPTIONS,
  WORK_ORDER_ANALYSIS_SOURCE_PICKER_OPTIONS,
  DEFAULT_WORK_ORDER_SOURCE_ITEMS,
  DEFAULT_WORK_ORDER_PROGRESS_ITEMS,
  formatWorkOrderAnalysisDate,
  formatWorkOrderAnalysisMonth,
  normalizeWorkOrderAnalysisPicker,
  normalizeWorkOrderMonth,
  normalizeWorkOrderDisplayTotal,
  normalizeWorkOrderSourceItems,
  normalizeWorkOrderProgressItems,
  getWorkOrderProgressMaxValue,
  buildWorkOrderAnalysisQuery,
  buildWorkOrderAnalysisSourceItems,
  buildWorkOrderAnalysisProgressItems,
  buildWorkOrderAnalysisViewModel,
  buildWorkOrderAnalysisSourceViewModel,
  buildWorkOrderAnalysisProgressViewModel,
};`,
);

const logic = moduleFactory();
const now = new Date();
const previousMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
const expectedDefaultMonth = `${previousMonthDate.getFullYear()}-${String(previousMonthDate.getMonth() + 1).padStart(2, '0')}`;

assert.strictEqual(logic.WORK_ORDER_ANALYSIS_TITLE, '工单分析');
assert.strictEqual(logic.WORK_ORDER_ANALYSIS_SOURCE_TITLE, '工单来源');
assert.strictEqual(logic.WORK_ORDER_ANALYSIS_HIGH_FREQUENCY_TITLE, '高发工单分析');
assert.strictEqual(logic.WORK_ORDER_ANALYSIS_TOTAL_LABEL, '总数(户)');
assert.strictEqual(logic.WORK_ORDER_ANALYSIS_DEFAULT_PICKER, 'month');
assert.strictEqual(logic.WORK_ORDER_ANALYSIS_DEFAULT_MONTH, expectedDefaultMonth);
assert.strictEqual(logic.WORK_ORDER_ANALYSIS_DISPLAY_TOTAL, 20029);
assert.deepStrictEqual(logic.WORK_ORDER_ANALYSIS_PICKER_OPTIONS, [
  { key: 'year', label: '年' },
  { key: 'month', label: '月' },
  { key: 'day', label: '日' },
]);
assert.deepStrictEqual(logic.WORK_ORDER_ANALYSIS_SOURCE_PICKER_OPTIONS, [
  { key: 'year', label: '年' },
  { key: 'month', label: '月' },
]);
assert.strictEqual(logic.formatWorkOrderAnalysisDate(new Date('2026-07-08T09:10:11'), 'year'), '2026');
assert.strictEqual(logic.formatWorkOrderAnalysisDate(new Date('2026-07-08T09:10:11'), 'month'), '2026-07');
assert.strictEqual(logic.formatWorkOrderAnalysisDate(new Date('2026-07-08T09:10:11'), 'day'), '2026-07-08');
assert.strictEqual(logic.formatWorkOrderAnalysisMonth(new Date('2026-07-08T09:10:11')), '2026-07');

assert.strictEqual(logic.normalizeWorkOrderAnalysisPicker('year'), 'year');
assert.strictEqual(logic.normalizeWorkOrderAnalysisPicker('day'), 'day');
assert.strictEqual(logic.normalizeWorkOrderAnalysisPicker('bad'), 'month');
assert.strictEqual(logic.normalizeWorkOrderMonth('2026-06'), '2026-06');
assert.strictEqual(logic.normalizeWorkOrderMonth('2026/06'), logic.WORK_ORDER_ANALYSIS_DEFAULT_MONTH);
assert.strictEqual(logic.normalizeWorkOrderDisplayTotal('300'), 300);
assert.strictEqual(logic.normalizeWorkOrderDisplayTotal('bad'), 20029);

const sourceItems = logic.normalizeWorkOrderSourceItems();
assert.strictEqual(sourceItems.length, 5);
assert.deepStrictEqual(
  sourceItems.map((item) => item.name),
  ['电台', '信访', '街道社区', '用户', '12345'],
);
assert.strictEqual(sourceItems[0].percentText, '26.5%');

const customSourceItems = logic.normalizeWorkOrderSourceItems([
  { key: 'custom', name: '自定义来源', value: '42', color: '#ffffff' },
]);
assert.deepStrictEqual(customSourceItems, [
  { key: 'custom', name: '自定义来源', value: 42, percentText: '', color: '#ffffff' },
]);

const progressItems = logic.normalizeWorkOrderProgressItems();
assert.strictEqual(progressItems.length, 10);
assert.strictEqual(progressItems[0].label, '报修');
assert.strictEqual(progressItems[9].rank, 10);
assert.strictEqual(logic.getWorkOrderProgressMaxValue(progressItems), 100);

const customProgressItems = logic.normalizeWorkOrderProgressItems([
  { rank: '7', label: '测试工单', value: '12', theme: 'blue' },
]);
assert.deepStrictEqual(customProgressItems, [
  { key: 'progress-7', rank: 7, label: '测试工单', value: 12, theme: 'blue' },
]);

assert.deepStrictEqual(logic.buildWorkOrderAnalysisQuery('2026-07'), {
  startProcessStartTime: '2026-07-01 00:00:00',
  endProcessStartTime: '2026-07-31 23:59:59',
});
assert.deepStrictEqual(
  logic.buildWorkOrderAnalysisQuery({ picker: 'year', date: '2026' }),
  {
    startProcessStartTime: '2026-01-01 00:00:00',
    endProcessStartTime: '2026-12-31 23:59:59',
  },
);
assert.deepStrictEqual(
  logic.buildWorkOrderAnalysisQuery({ picker: 'month', date: '2026-07' }),
  {
    startProcessStartTime: '2026-07-01 00:00:00',
    endProcessStartTime: '2026-07-31 23:59:59',
  },
);
assert.deepStrictEqual(
  logic.buildWorkOrderAnalysisQuery({ picker: 'day', date: '2026-07-08' }),
  {
    startProcessStartTime: '2026-07-08 00:00:00',
    endProcessStartTime: '2026-07-08 23:59:59',
  },
);

const workOrderRows = [
  {
    callReflectSource: '用户来电',
    callReflectType: '用户求助',
    callReflectContent: '庭院管道漏水',
  },
  {
    callReflectSource: '用户来电',
    callReflectType: '用户求助',
    callReflectContent: '庭院管道漏水',
  },
  {
    callReflectSource: '12345',
    callReflectType: '服务咨询',
    callReflectContent: '用水',
  },
];

assert.deepStrictEqual(logic.buildWorkOrderAnalysisSourceItems(workOrderRows), [
  {
    key: 'source-0-用户来电',
    name: '用户来电',
    value: 2,
    color: '#099ffa',
    percentText: '66.7%',
  },
  {
    key: 'source-1-12345',
    name: '12345',
    value: 1,
    color: '#0de66e',
    percentText: '33.3%',
  },
]);

assert.deepStrictEqual(logic.buildWorkOrderAnalysisProgressItems(workOrderRows), [
  {
    key: 'progress-1-用户求助',
    rank: 1,
    label: '用户求助',
    value: 2,
    theme: 'red',
  },
  {
    key: 'progress-2-服务咨询',
    rank: 2,
    label: '服务咨询',
    value: 1,
    theme: 'orange',
  },
]);

assert.deepStrictEqual(logic.buildWorkOrderAnalysisViewModel(workOrderRows), {
  displayTotal: 3,
  sourceItems: [
    {
      key: 'source-0-用户来电',
      name: '用户来电',
      value: 2,
      color: '#099ffa',
      percentText: '66.7%',
    },
    {
      key: 'source-1-12345',
      name: '12345',
      value: 1,
      color: '#0de66e',
      percentText: '33.3%',
    },
  ],
  progressItems: [
    {
      key: 'progress-1-用户求助',
      rank: 1,
      label: '用户求助',
      value: 2,
      theme: 'red',
    },
    {
      key: 'progress-2-服务咨询',
      rank: 2,
      label: '服务咨询',
      value: 1,
      theme: 'orange',
    },
  ],
});

assert.deepStrictEqual(
  logic.buildWorkOrderAnalysisSourceViewModel({
    total: 18,
    items: [
      { source: '用户来电', count: 12, percent: 66.6667 },
      { sourceName: '12345', value: 6, ratio: 0.3333 },
    ],
  }),
  {
    displayTotal: 18,
    sourceItems: [
      {
        key: 'source-0-用户来电',
        name: '用户来电',
        value: 12,
        color: '#099ffa',
        percentText: '66.7%',
      },
      {
        key: 'source-1-12345',
        name: '12345',
        value: 6,
        color: '#0de66e',
        percentText: '33.3%',
      },
    ],
  },
);

assert.deepStrictEqual(
  logic.buildWorkOrderAnalysisProgressViewModel({
    rows: [
      { name: '服务咨询', count: 10 },
      { callReflectType: '用户求助', value: 8 },
      { label: '管网问题', num: 3, rank: 8, theme: 'blue' },
    ],
  }),
  {
    progressItems: [
      {
        key: 'progress-1-服务咨询',
        rank: 1,
        label: '服务咨询',
        value: 10,
        theme: 'red',
      },
      {
        key: 'progress-2-用户求助',
        rank: 2,
        label: '用户求助',
        value: 8,
        theme: 'orange',
      },
      {
        key: 'progress-8-管网问题',
        rank: 3,
        label: '管网问题',
        value: 3,
        theme: 'yellow',
      },
    ],
  },
);

console.log('WorkOrderAnalysis logic tests passed');
