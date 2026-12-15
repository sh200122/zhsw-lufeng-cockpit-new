const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const sourcePath = path.join(__dirname, 'logic.js');
const source = fs.readFileSync(sourcePath, 'utf8');
const transformed = source
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ');

const context = { module: { exports: {} }, exports: {} };
vm.runInNewContext(`${transformed}\nmodule.exports = {
  PLACEHOLDER,
  DEFAULT_BUSINESS_PERFORMANCE_MODEL,
  buildBusinessPerformanceModelFromBenefitStatistics,
  normalizeBusinessPerformanceModel,
  normalizeBusinessPerformanceCompare,
  isBusinessPerformancePlaceholder,
  isBusinessPerformanceCompareDown,
};`, context);

const logic = context.module.exports;

assert.equal(logic.PLACEHOLDER, '-');

const emptyModel = logic.buildBusinessPerformanceModelFromBenefitStatistics({});
assert.equal(emptyModel.metrics[0].value, '-');
assert.equal(emptyModel.metrics[1].value, '-');
assert.equal(emptyModel.compare.value, '-');
assert.equal(emptyModel.compare.trend, 'down');
assert.equal(emptyModel.compare.dotType, 'green');
assert.equal(emptyModel.stability.value, '-');

const normalizedEmpty = logic.normalizeBusinessPerformanceModel(undefined);
assert.equal(normalizedEmpty.compare.trend, 'down');
assert.equal(normalizedEmpty.compare.dotType, 'green');
assert.equal(logic.isBusinessPerformanceCompareDown(normalizedEmpty.compare), true);

const dataModel = logic.buildBusinessPerformanceModelFromBenefitStatistics({
  tonWaterDrugConsumption: 1.234,
  outgoingResidualChlorinePassRate: 97.6,
  tonWaterDrugConsumptionHuanRate: -0.012,
  continuousStableDays: 120,
});
assert.equal(dataModel.metrics[0].value, 1.23);
assert.equal(dataModel.metrics[1].value, 97.6);
assert.equal(dataModel.compare.value, 1.2);
assert.equal(dataModel.compare.trend, 'down');
assert.equal(dataModel.compare.dotType, 'green');
assert.equal(logic.isBusinessPerformanceCompareDown(dataModel.compare), true);
assert.equal(dataModel.stability.value, 120);

const upModel = logic.buildBusinessPerformanceModelFromBenefitStatistics({
  tonWaterDrugConsumptionHuanRate: 0.012,
});
assert.equal(upModel.compare.trend, 'up');
assert.equal(upModel.compare.dotType, 'red');
assert.equal(logic.isBusinessPerformanceCompareDown(upModel.compare), false);

const zeroModel = logic.buildBusinessPerformanceModelFromBenefitStatistics({
  tonWaterDrugConsumptionHuanRate: 0,
});
assert.equal(zeroModel.compare.value, 0);
assert.equal(zeroModel.compare.trend, 'down');
assert.equal(zeroModel.compare.dotType, 'green');
assert.equal(logic.isBusinessPerformanceCompareDown(zeroModel.compare), true);

console.log('BusinessPerformance logic tests passed');
