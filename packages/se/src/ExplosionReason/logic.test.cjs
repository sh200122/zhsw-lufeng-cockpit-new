const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const sourcePath = path.join(__dirname, 'logic.js');
const source = fs.readFileSync(sourcePath, 'utf8');
const transformed = source
  .replace("import dayjs from 'dayjs';", "const dayjs = require('dayjs');")
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ')
  .concat(`
module.exports = {
  buildExplosionReasonRequestBody,
  buildExplosionReasonSummary,
  buildExplosionReasonViewModel,
  normalizeExplosionReasonItems,
};
`);

const tempPath = path.join(__dirname, `.__explosion-reason-logic-${Date.now()}.cjs`);
fs.writeFileSync(tempPath, transformed);
const logic = require(tempPath);
fs.unlinkSync(tempPath);

assert.deepEqual(
  logic.buildExplosionReasonRequestBody({
    partitionInfo: {
      areaScope: {
        lngLats: '120,30;121,31',
      },
    },
    timeType: 'month',
    timeValue: '2026-07-09',
  }),
  {
    startTimeBegin: '2026-07-01 00:00:00',
    startTimeEnd: '2026-07-31 23:59:59',
    location: 'POLYGON((120 30,121 31))',
    locationSrid: 0,
  },
);

const rows = logic.normalizeExplosionReasonItems([
  {
    id: 10,
    level: 2,
    alarmLines: [{ alarmLineCode: 'GX-01' }, { alarmLineCode: 'GX-02' }],
    startTime: '2026-07-09 12:00:00',
    pressurePointName: '测压点',
    pressurePointCode: 'P01',
  },
]);

assert.deepEqual(rows, [
  {
    id: '10',
    level: 2,
    title: '管线(GX-01、GX-02)',
    pipelineName: 'GX-01、GX-02',
    alarmCode: '10',
    alarmTime: '2026-07-09 12:00:00',
    location: '测压点P01',
    raw: {
      id: 10,
      level: 2,
      alarmLines: [{ alarmLineCode: 'GX-01' }, { alarmLineCode: 'GX-02' }],
      startTime: '2026-07-09 12:00:00',
      pressurePointName: '测压点',
      pressurePointCode: 'P01',
    },
  },
]);

assert.equal(
  logic.normalizeExplosionReasonItems([
    {
      id: 11,
      level: 1,
      lineCode: 'GX-03',
      startTime: '2026-07-10 08:00:00',
    },
  ])[0].location,
  '-',
);

const burstFieldsRow = logic.normalizeExplosionReasonItems([
  {
    id: '207300540462272999',
    alarmCode: 'A-003',
    startTime: '2026-07-03 18:22:33',
    alarmTime: '2026-07-01 10:00:00',
  },
])[0];

assert.equal(burstFieldsRow.alarmCode, '207300540462272999');
assert.equal(burstFieldsRow.alarmTime, '2026-07-03 18:22:33');

assert.equal(
  logic.normalizeExplosionReasonItems([
    {
      id: '1',
      facilityAddress: '德清县富国路2号',
      pressurePointName: '测压点',
      pressurePointCode: 'P01',
    },
  ])[0].location,
  '德清县富国路2号',
);

assert.deepEqual(
  logic.buildExplosionReasonSummary({}, rows),
  {
    label: '爆管预警次数',
    value: 1,
    unit: '次',
    icon: 'ysgw',
  },
);

const viewModel = logic.buildExplosionReasonViewModel({
  items: [],
});

assert.equal(viewModel.items.length, 0);
assert.equal(viewModel.summary.value, '-');
assert.equal(viewModel.emptyText, '暂无爆管预警数据');

console.log('ExplosionReason logic tests passed');
