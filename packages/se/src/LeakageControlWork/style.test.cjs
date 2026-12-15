const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const stylePath = path.join(__dirname, 'index.less');
const styleSource = fs.readFileSync(stylePath, 'utf8');

assert.doesNotMatch(
  styleSource,
  /border:\s*1px\s+solid\s+rgba\(69,\s*163,\s*255,\s*0\.22\);/,
  'LeakageControlWork root should not keep outer border',
);

console.log('LeakageControlWork style tests passed');
