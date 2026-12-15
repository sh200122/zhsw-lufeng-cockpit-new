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
  SERVICE_QUALITY_LAYOUT_WIDTH,
  SERVICE_QUALITY_LAYOUT_HEIGHT,
  SERVICE_QUALITY_PANEL,
  SERVICE_QUALITY_COLUMNS,
  normalizeServiceQualityLayoutStyle,
};`,
);

const logic = moduleFactory();

assert.strictEqual(logic.SERVICE_QUALITY_LAYOUT_WIDTH, 1920);
assert.strictEqual(logic.SERVICE_QUALITY_LAYOUT_HEIGHT, 720);
assert.deepStrictEqual(logic.SERVICE_QUALITY_PANEL, {
  left: 61,
  top: 91,
  width: 1800,
  height: 544,
});
assert.deepStrictEqual(logic.SERVICE_QUALITY_COLUMNS.left, {
  left: 40,
  top: 16,
  width: 403,
});
assert.deepStrictEqual(logic.SERVICE_QUALITY_COLUMNS.center, {
  left: 495,
  top: 16,
  width: 820,
});
assert.deepStrictEqual(logic.SERVICE_QUALITY_COLUMNS.right, {
  left: 1350,
  top: 17,
  width: 403,
});
assert.deepStrictEqual(logic.normalizeServiceQualityLayoutStyle({ width: 100 }), { width: 100 });
assert.deepStrictEqual(logic.normalizeServiceQualityLayoutStyle(null), {});

console.log('ServiceQualityLayout logic tests passed');
