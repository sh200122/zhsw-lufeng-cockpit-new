const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const sourcePath = path.join(__dirname, 'logic.js');
const source = fs.readFileSync(sourcePath, 'utf8');
const transformed = source
  .replace("import dayjs from 'dayjs';", "const dayjs = require('dayjs');")
  .replace(
    "import { resolvePartitionHealthReasonsMonth } from '../PartitionHealthReasons/logic';",
    "const { resolvePartitionHealthReasonsMonth } = require('../PartitionHealthReasons/logic.test.stub.cjs');",
  )
  .replace(
    "import { resolvePortalContainer as resolveUserModalPortalContainer } from '../UserWaterBehaviorModal/logic';",
    "const { resolvePortalContainer: resolveUserModalPortalContainer } = require('../UserWaterBehaviorModal/logic.test.stub.cjs');",
  )
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ')
  .concat(`
module.exports = {
  LEAKAGE_REASON_INVESTIGATION_DEFAULT_PARTITION_ID,
  buildLeakageReasonInvestigationRequestContext,
  resolveLeakageReasonInvestigationPartitionId,
};
`);

const tempPath = path.join(__dirname, `.__leakage-reason-investigation-logic-${Date.now()}.cjs`);
const partitionStubPath = path.join(__dirname, '../PartitionHealthReasons/logic.test.stub.cjs');
const userWaterStubPath = path.join(__dirname, '../UserWaterBehaviorModal/logic.test.stub.cjs');

fs.writeFileSync(
  partitionStubPath,
  "module.exports = { resolvePartitionHealthReasonsMonth: (value) => value || '' };",
);
fs.writeFileSync(
  userWaterStubPath,
  'module.exports = { resolvePortalContainer: () => null };',
);
fs.writeFileSync(tempPath, transformed);

const logic = require(tempPath);

fs.unlinkSync(tempPath);
fs.unlinkSync(partitionStubPath);
fs.unlinkSync(userWaterStubPath);

assert.equal(logic.LEAKAGE_REASON_INVESTIGATION_DEFAULT_PARTITION_ID, '');
assert.equal(logic.resolveLeakageReasonInvestigationPartitionId(), '');
assert.equal(
  logic.resolveLeakageReasonInvestigationPartitionId(undefined, { id: '27' }),
  '27',
);

const emptyContext = logic.buildLeakageReasonInvestigationRequestContext({
  timeValue: '2026-07-01',
});

assert.equal(emptyContext.partitionId, '');
assert.equal(emptyContext.partitionAreaId, '');

const partitionContext = logic.buildLeakageReasonInvestigationRequestContext({
  partitionId: '19',
  timeValue: '2026-07-01',
});

assert.equal(partitionContext.partitionId, '19');
assert.equal(partitionContext.partitionAreaId, '19');

console.log('LeakageReasonInvestigationModal logic tests passed');
