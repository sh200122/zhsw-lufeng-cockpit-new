const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const sourcePath = path.join(__dirname, 'logic.js');
const source = fs.readFileSync(sourcePath, 'utf8');
const transformed = source
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ')
  .concat(`
module.exports = {
  COMPLAINT_INDEX_DATE_RANGE,
  COMPLAINT_INDEX_DATE_RANGE_VALUE,
  DEFAULT_COMPLAINT_INDEX_FACTORS,
  buildComplaintIndexRequestParams,
  buildComplaintIndexViewModel,
  isComplaintIndexViewModelEmpty,
  mapWordCloudToKeywordSlots,
  normalizeComplaintIndexDateRange,
  normalizeComplaintIndexDateRangeValue,
  normalizeComplaintIndexFactors,
  normalizeComplaintIndexKeywords,
  normalizeComplaintIndexRating,
  resolveComplaintIndexLevel,
  scoreComplaintBehaviorByCount,
  scorePerformanceBehaviorByMonths,
  scoreWaterFeatureByMonths,
};
`);
const tempPath = path.join(os.tmpdir(), `complaint-index-logic-${Date.now()}.cjs`);
fs.writeFileSync(tempPath, transformed);
const logic = require(tempPath);
fs.unlinkSync(tempPath);

const defaults = logic.normalizeComplaintIndexFactors();
assert.equal(defaults.length, 3);
assert.deepEqual(
  defaults.map((item) => `${item.label}:${item.level}/${item.maxLevel}`),
  ['用水特征:3/3', '客诉行为:3/3', '履约行为:2/3'],
);

const custom = logic.normalizeComplaintIndexFactors([
  { key: 'custom', label: '', level: 9, maxLevel: 4 },
]);
assert.equal(custom[0].label, '用水特征');
assert.equal(custom[0].level, 4);
assert.equal(custom[0].maxLevel, 4);

const fallback = logic.normalizeComplaintIndexFactors([]);
assert.equal(fallback[1].key, 'complaintBehavior');

assert.deepEqual(
  logic.normalizeComplaintIndexRating(),
  { level: 3, maxLevel: 3 },
);

assert.deepEqual(
  logic.normalizeComplaintIndexRating(9, 4),
  { level: 4, maxLevel: 4 },
);

assert.deepEqual(
  logic.normalizeComplaintIndexRating(-1, 0),
  { level: 0, maxLevel: 1 },
);

assert.equal(
  logic.normalizeComplaintIndexDateRange(''),
  logic.COMPLAINT_INDEX_DATE_RANGE,
);

assert.deepEqual(
  logic.normalizeComplaintIndexDateRangeValue(),
  logic.COMPLAINT_INDEX_DATE_RANGE_VALUE,
);

assert.deepEqual(
  logic.normalizeComplaintIndexDateRangeValue('2025-06  ~  2026-06'),
  ['2025-06', '2026-06'],
);

assert.deepEqual(
  logic.normalizeComplaintIndexDateRangeValue('invalid'),
  logic.COMPLAINT_INDEX_DATE_RANGE_VALUE,
);

assert.deepEqual(
  logic.normalizeComplaintIndexDateRangeValue(['2025-06']),
  logic.COMPLAINT_INDEX_DATE_RANGE_VALUE,
);

const keywords = logic.normalizeComplaintIndexKeywords([{ text: '测试关键词' }]);
assert.equal(keywords[0].text, '测试关键词');
assert.equal(keywords[0].level, 'vertical');

const positionedKeywords = logic.normalizeComplaintIndexKeywords([
  {
    key: 'waterFeeDispute-0',
    classKey: 'waterFeeDispute',
    text: '服务咨询',
    level: 'large',
  },
]);
assert.equal(positionedKeywords[0].classKey, 'waterFeeDispute');

assert.equal(logic.scoreComplaintBehaviorByCount(), 0);
assert.equal(logic.scoreComplaintBehaviorByCount(2), 3);
assert.equal(logic.scoreComplaintBehaviorByCount(3), 2);
assert.equal(logic.scoreComplaintBehaviorByCount(5), 1);

assert.equal(logic.scorePerformanceBehaviorByMonths(), 0);
assert.equal(logic.scorePerformanceBehaviorByMonths([
  { arrearsAmount: 40, arrearsFlag: true },
  { arrearsAmount: 45, arrearsFlag: true },
]), 2);
assert.equal(logic.scorePerformanceBehaviorByMonths([
  { arrearsAmount: 40, arrearsFlag: true },
  { arrearsAmount: 35, arrearsFlag: true },
  { arrearsAmount: 10, arrearsFlag: true },
]), 1);

assert.equal(logic.scoreWaterFeatureByMonths(), 0);
assert.equal(logic.scoreWaterFeatureByMonths([
  { dailyAvgWaterGrowthRate: 0.5, nightMinFlowOverThresholdCount: 0 },
]), 1);
assert.equal(logic.scoreWaterFeatureByMonths([
  { dailyAvgWaterGrowthRate: 31, nightMinFlowOverThresholdCount: 1 },
]), 2);
assert.equal(logic.scoreWaterFeatureByMonths([
  { dailyAvgWaterGrowthRate: 10, nightMinFlowOverThresholdCount: 2 },
  { dailyAvgWaterGrowthRate: 8, nightMinFlowOverThresholdCount: 3 },
]), 1);

assert.equal(logic.resolveComplaintIndexLevel([0, 3, 2]), 2);
assert.equal(logic.resolveComplaintIndexLevel([0, 0, 0]), 0);

assert.deepEqual(logic.buildComplaintIndexRequestParams({
  phone: '13648786009',
  waterUserCode: 'W001',
  dateRange: ['2026-01', '2026-06'],
  extraParams: { tenantId: 't1' },
}), {
  phone: '13648786009',
  startMonth: '2026-01',
  endMonth: '2026-06',
  tenantId: 't1',
  waterUserCode: 'W001',
});

assert.deepEqual(logic.buildComplaintIndexRequestParams({
  phone: undefined,
  dateRange: ['2026-01', '2026-06'],
}), {
  phone: undefined,
  startMonth: '2026-01',
  endMonth: '2026-06',
});

const slotWords = logic.mapWordCloudToKeywordSlots(['投诉多', '欠费高']);
assert.equal(slotWords.length, 2);
assert.equal(slotWords[0].text, '投诉多');
assert.equal(slotWords[1].text, '欠费高');

const longMainWord = logic.mapWordCloudToKeywordSlots(['供水服务咨询']);
assert.equal(longMainWord[0].classKey, 'waterFeeDispute');
assert.equal(longMainWord[0].level, 'medium');

const fiveSlotWords = logic.mapWordCloudToKeywordSlots([
  '管网问题',
  '用户求助',
  '服务咨询',
  '频繁投诉',
  '居民小区',
]);
assert.deepEqual(
  fiveSlotWords.map((item) => item.classKey),
  ['date', 'stopWater', 'waterFeeDispute', 'frequentComplaints', 'serviceAttitude'],
);

const tenSlotWords = logic.mapWordCloudToKeywordSlots([
  '词1',
  '词2',
  '词3',
  '词4',
  '词5',
  '词6',
  '词7',
  '词8',
  '词9',
  '词10',
]);
assert.deepEqual(
  tenSlotWords.map((item) => item.classKey),
  ['date', 'stopWater', 'waterFeeDispute', 'visitDissatisfied', 'frequentComplaints', 'arrears', 'serviceAttitude', 'pressure', 'enterpriseUser', 'groupLabel'],
);

const longMediumWord = logic.mapWordCloudToKeywordSlots([
  '词1',
  '供水服务咨询',
  '词3',
  '词4',
]);
assert.equal(longMediumWord[1].classKey, 'visitDissatisfied');
assert.equal(longMediumWord[1].level, 'small');

const manySlotWords = logic.mapWordCloudToKeywordSlots([
  '词1',
  '词2',
  '词3',
  '词4',
  '词5',
  '词6',
  '词7',
  '词8',
  '词9',
  '词10',
  '词11',
]);
assert.equal(manySlotWords.length, 10);
assert.equal(
  new Set(manySlotWords.map((item) => item.classKey)).size,
  manySlotWords.length,
);

const viewModel = logic.buildComplaintIndexViewModel({
  complaintBehavior: {
    starLevel: 2,
    complaintCount: 9,
    wordCloud: ['频繁投诉'],
  },
  marketingUserStatistics: {
    performanceBehaviorStar: 0,
    waterFeatureStar: 3,
    marketingUserWordCloud: ['夜间用水'],
    months: [
      { arrearsAmount: 100, arrearsFlag: true, dailyAvgWaterGrowthRate: 0.1 },
    ],
  },
});
assert.equal(viewModel.complaintIndexLevel, 2);
assert.deepEqual(
  viewModel.factors.map((item) => `${item.key}:${item.level}`),
  ['waterFeature:3', 'complaintBehavior:2', 'contractBehavior:3'],
);
assert.equal(viewModel.keywords[0].text, '频繁投诉');
assert.equal(viewModel.keywords[1].text, '夜间用水');
assert.equal(viewModel.keywords.length, 2);

const partialViewModel = logic.buildComplaintIndexViewModel({
  complaintBehavior: {
    starLevel: 1,
    wordCloud: ['单接口'],
  },
});
assert.deepEqual(
  partialViewModel.factors.map((item) => `${item.key}:${item.level}`),
  ['waterFeature:3', 'complaintBehavior:1', 'contractBehavior:2'],
);
assert.equal(partialViewModel.complaintIndexLevel, 1);

const noDataViewModel = logic.buildComplaintIndexViewModel({
  complaintBehavior: { starLevel: 0 },
  marketingUserStatistics: {
    performanceBehaviorStar: 0,
    waterFeatureStar: 0,
    months: [],
  },
});
assert.equal(noDataViewModel.isEmpty, true);
assert.equal(logic.isComplaintIndexViewModelEmpty(noDataViewModel), true);

const sampleViewModel = logic.buildComplaintIndexViewModel({
  complaintBehavior: {
    starLevel: 3,
    complaintCount: 1,
    wordCloud: ['服务咨询', '2026-06'],
  },
  marketingUserStatistics: {
    performanceBehaviorStar: 0,
    waterFeatureStar: 0,
    marketingUserWordCloud: ['居民小区', '正常'],
    months: [],
  },
});
assert.equal(sampleViewModel.complaintIndexLevel, 3);
assert.deepEqual(
  sampleViewModel.factors.map((item) => `${item.key}:${item.level}`),
  ['waterFeature:3', 'complaintBehavior:3', 'contractBehavior:3'],
);
assert.deepEqual(
  sampleViewModel.keywords.map((item) => item.text),
  ['服务咨询', '2026-06', '居民小区', '正常'],
);
assert.deepEqual(
  sampleViewModel.keywords.map((item) => item.classKey),
  ['date', 'visitDissatisfied', 'waterFeeDispute', 'frequentComplaints'],
);
assert.equal(logic.isComplaintIndexViewModelEmpty(sampleViewModel), false);

console.log('UserProfileComplaintIndex logic tests passed');
