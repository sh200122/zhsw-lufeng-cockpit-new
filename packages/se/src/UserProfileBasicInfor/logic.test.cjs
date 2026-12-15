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
  resolveWaterUserPhone,
  resolveWaterUserRecord,
};
`);
const tempPath = path.join(os.tmpdir(), `user-profile-basic-infor-logic-${Date.now()}.cjs`);
fs.writeFileSync(tempPath, transformed);
const logic = require(tempPath);
fs.unlinkSync(tempPath);

assert.deepEqual(
  logic.resolveWaterUserRecord({
    '00019845': {
      id: 'u-1',
      code: '00019845',
      phone: '13648786009',
    },
  }),
  {
    id: 'u-1',
    code: '00019845',
    phone: '13648786009',
  },
);

assert.deepEqual(
  logic.resolveWaterUserRecord([
    {
      id: 'u-2',
      code: '00019845',
      phone: '13800000000',
    },
  ]),
  {
    id: 'u-2',
    code: '00019845',
    phone: '13800000000',
  },
);

assert.equal(
  logic.resolveWaterUserPhone({ phone: ' 13648786009 ' }),
  '13648786009',
);

assert.equal(
  logic.resolveWaterUserPhone({ contactPhone: '13500001111' }),
  '13500001111',
);

console.log('UserProfileBasicInfor logic tests passed');
