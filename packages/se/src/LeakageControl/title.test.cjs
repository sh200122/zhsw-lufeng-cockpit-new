const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const sourcePath = path.join(__dirname, 'index.js');
const source = fs.readFileSync(sourcePath, 'utf8');

assert.match(
  source,
  /import\s+\{[^}]*Container[^}]*\}\s+from\s+'@vtx\/co';/,
  'LeakageControl should import Container from @vtx/co',
);

assert.match(
  source,
  /import\s+\{\s*fetchLeakageControlModel\s*\}\s+from\s+'..\/service\/service';/,
  'LeakageControl should import the leakage control service fetcher',
);

assert.match(
  source,
  /fetchLeakageControlModel\s*\(/,
  'LeakageControl should fetch summary data through the SE service layer',
);

assert.match(
  source,
  /<Container[\s\S]*title=\{resolvedModel\.title\}/,
  'LeakageControl should render title with Container',
);

assert.match(
  source,
  /cardConfig\.bg/,
  'LeakageControl should render compare cards with background assets',
);

assert.doesNotMatch(
  source,
  /CircleTitle/,
  'LeakageControl should not render CircleTitle',
);

assert.doesNotMatch(
  source,
  /DatePicker/,
  'LeakageControl should not render DatePicker',
);

assert.match(
  source,
  /fetchLeakageControlModel\(resolvedFetchParams\)/,
  'LeakageControl should fetch summary data with month params',
);

assert.match(
  source,
  /monthValue/,
  'LeakageControl should accept monthValue prop',
);

console.log('LeakageControl title tests passed');
