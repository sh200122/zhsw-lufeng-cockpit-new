const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const sourcePath = path.join(__dirname, 'index.js');
const source = fs.readFileSync(sourcePath, 'utf8');

assert.match(
  source,
  /import\s+\{[^}]*Container[^}]*FactorLeakage[^}]*PipeNetworkCard[^}]*\}\s+from\s+'@vtx\/co';/,
  'LeakageControlWork should import Container, FactorLeakage and PipeNetworkCard from @vtx/co',
);

assert.match(
  source,
  /import\s+\{\s*Text\s*\}\s+from\s+'@vtx\/ui';/,
  'LeakageControlWork should import Text from @vtx/ui',
);

assert.match(
  source,
  /normalizeLeakageControlWorkModel/,
  'LeakageControlWork should normalize incoming model before render',
);

assert.match(
  source,
  /buildLeakageControlWorkCardProps/,
  'LeakageControlWork should adapt work-order rows through logic helpers',
);

assert.match(
  source,
  /<Container[\s\S]*title=\{resolvedModel\.title\}/,
  'LeakageControlWork should render top title with shared Container',
);

assert.doesNotMatch(
  source,
  /function\s+TitleShell\s*\(/,
  'LeakageControlWork should not keep local TitleShell after switching to shared Container',
);

assert.match(
  source,
  /width:\s*LEAKAGE_CONTROL_WORK_SIZE\.width/,
  'LeakageControlWork root width should use shared size constant',
);

assert.match(
  source,
  /height:\s*LEAKAGE_CONTROL_WORK_SIZE\.height/,
  'LeakageControlWork root height should use shared size constant',
);

assert.match(
  source,
  /resolvedModel\.metrics\.map[\s\S]*<FactorLeakage/,
  'LeakageControlWork should render metric cards from resolvedModel.metrics',
);

assert.match(
  source,
  /workOrders\.map[\s\S]*<PipeNetworkCard/,
  'LeakageControlWork should render work-order cards from workOrders',
);

assert.match(
  source,
  /import\s+\{[^}]*GeneralModel[^}]*\}\s+from\s+'@vtx\/co';/,
  'LeakageControlWork should import GeneralModel from @vtx/co',
);

assert.match(
  source,
  /handleCardClick/,
  'LeakageControlWork should handle work-order card click',
);

assert.match(
  source,
  /fetchLeakageControlWorkModel\(resolvedRequestParams\)/,
  'LeakageControlWork should fetch remote model with request params',
);

assert.match(
  source,
  /LeakageControlWorkHistoryModal/,
  'LeakageControlWork should render history case modal',
);

console.log('LeakageControlWork component tests passed');
