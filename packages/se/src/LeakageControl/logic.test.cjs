const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const dayjsModulePath = require.resolve('dayjs', { paths: [__dirname] });
const donutCoreAssetPath = path.join(__dirname, 'assets/356.png');
const donutGlowAssetPath = path.join(
  __dirname,
  'assets/b31f333b18df789459b7c9d382cab8c2fc91ab17.png',
);
const compareBgHuanbiAssetPath = path.join(__dirname, 'assets/Subtract.svg');
const compareBgTongbiAssetPath = path.join(__dirname, 'assets/SubtractGreen.svg');
const donutRingAssetPath = path.join(
  __dirname,
  'assets/ec648b148c8d50524f63d324cd1da995d4fe2c2f.png',
);
const donutOutlineAssetPath = path.join(__dirname, 'assets/椭圆 649.svg');
const hbUpBgAssetPath = path.join(__dirname, 'assets/hbUpBg.png');
const hbDownBgAssetPath = path.join(__dirname, 'assets/hbDownBg.png');
const tbUpBgAssetPath = path.join(__dirname, 'assets/tbUpBg.png');
const tbDownBgAssetPath = path.join(__dirname, 'assets/tbDownBg.png');

const sourcePath = path.join(__dirname, 'logic.js');
const source = fs.readFileSync(sourcePath, 'utf8');
const transformed = source
  .replace("import dayjs from 'dayjs';", `const dayjs = require(${JSON.stringify(dayjsModulePath)});`)
  .replace(
    "import leakageControlDonutCore from './assets/356.png';",
    `const leakageControlDonutCore = ${JSON.stringify(donutCoreAssetPath)};`,
  )
  .replace(
    "import leakageControlDonutGlow from './assets/b31f333b18df789459b7c9d382cab8c2fc91ab17.png';",
    `const leakageControlDonutGlow = ${JSON.stringify(donutGlowAssetPath)};`,
  )
  .replace(
    "import leakageControlDonutRing from './assets/ec648b148c8d50524f63d324cd1da995d4fe2c2f.png';",
    `const leakageControlDonutRing = ${JSON.stringify(donutRingAssetPath)};`,
  )
  .replace(
    "import leakageControlDonutOutline from './assets/椭圆 649.svg';",
    `const leakageControlDonutOutline = ${JSON.stringify(donutOutlineAssetPath)};`,
  )
  .replace(
    "import hbUpBg from './assets/hbUpBg.png';",
    `const hbUpBg = ${JSON.stringify(hbUpBgAssetPath)};`,
  )
  .replace(
    "import hbDownBg from './assets/hbDownBg.png';",
    `const hbDownBg = ${JSON.stringify(hbDownBgAssetPath)};`,
  )
  .replace(
    "import tbUpBg from './assets/tbUpBg.png';",
    `const tbUpBg = ${JSON.stringify(tbUpBgAssetPath)};`,
  )
  .replace(
    "import tbDownBg from './assets/tbDownBg.png';",
    `const tbDownBg = ${JSON.stringify(tbDownBgAssetPath)};`,
  )
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ')
  .concat(`
module.exports = {
  LEAKAGE_CONTROL_COMPARE_BG_IMAGES,
  LEAKAGE_CONTROL_HEADER_ICON,
  LEAKAGE_CONTROL_DONUT_IMAGES,
  LEAKAGE_CONTROL_COMPARE_CARDS,
  LEAKAGE_CONTROL_DEFAULT_YEAR,
  LEAKAGE_CONTROL_SUMMARY_DATE_FORMAT,
  DEFAULT_LEAKAGE_CONTROL_MODEL,
  buildLeakageControlModelFromSummary,
  buildLeakageControlSummaryQuery,
  normalizeLeakageControlModel,
  normalizeLeakageControlYearValue,
  resolveLeakageControlCompareBg,
};
`);

const tempPath = path.join(os.tmpdir(), `__leakage-control-logic-${Date.now()}.cjs`);
fs.writeFileSync(tempPath, transformed);

let logic;
try {
  logic = require(tempPath);
} finally {
  if (fs.existsSync(tempPath)) {
    fs.unlinkSync(tempPath);
  }
}

assert.equal(logic.LEAKAGE_CONTROL_DEFAULT_YEAR, '2025-01-01');
assert.equal(logic.LEAKAGE_CONTROL_SUMMARY_DATE_FORMAT, 'YYYY-MM-DD HH:mm:ss');
assert.equal(
  logic.normalizeLeakageControlYearValue('2026-07-09').format('YYYY-MM-DD'),
  '2026-07-01',
);
assert.equal(
  logic.normalizeLeakageControlYearValue('bad-input').format('YYYY-MM-DD'),
  '2025-01-01',
);

const normalized = logic.normalizeLeakageControlModel({
  sectionLabel: 'DMA',
  metric: {
    value: 42.3,
  },
  compares: [
    {
      value: 1.2,
    },
  ],
});

assert.equal(normalized.sectionLabel, 'DMA');
assert.equal(normalized.title, '漏损控制成效');
assert.equal(normalized.metric.value, 42.3);
assert.equal(normalized.metric.label, '平均漏损率');
assert.equal(normalized.compares[0].label, '环比');
assert.equal(normalized.compares[0].value, 1.2);
assert.equal(normalized.compares[0].trend, 'up');
assert.equal(normalized.compares[0].dotType, 'red');
assert.equal(normalized.compares[1].label, '同比');
assert.equal(normalized.compares[1].trend, 'up');
assert.equal(normalized.compares[1].dotType, 'red');

const nullModel = logic.normalizeLeakageControlModel(null);
assert.equal(nullModel.title, logic.DEFAULT_LEAKAGE_CONTROL_MODEL.title);
assert.equal(nullModel.metric.value, logic.DEFAULT_LEAKAGE_CONTROL_MODEL.metric.value);
assert.equal(nullModel.compares[0].label, '环比');

assert.equal(logic.LEAKAGE_CONTROL_HEADER_ICON.startsWith('data:image/svg+xml'), true);
assert.deepEqual(logic.LEAKAGE_CONTROL_DONUT_IMAGES, {
  glow: donutGlowAssetPath,
  outline: donutOutlineAssetPath,
  ring: donutRingAssetPath,
  core: donutCoreAssetPath,
});
assert.deepEqual(logic.LEAKAGE_CONTROL_COMPARE_BG_IMAGES, {
  huanbi: {
    up: hbUpBgAssetPath,
    down: hbDownBgAssetPath,
  },
  tongbi: {
    up: tbUpBgAssetPath,
    down: tbDownBgAssetPath,
  },
});

assert.equal(logic.resolveLeakageControlCompareBg('huanbi', { value: 1.2 }), hbUpBgAssetPath);
assert.equal(logic.resolveLeakageControlCompareBg('huanbi', { value: -1.2 }), hbDownBgAssetPath);
assert.equal(logic.resolveLeakageControlCompareBg('tongbi', { value: 2.3 }), tbUpBgAssetPath);
assert.equal(logic.resolveLeakageControlCompareBg('tongbi', { value: -2.3 }), tbDownBgAssetPath);

assert.equal(logic.LEAKAGE_CONTROL_COMPARE_CARDS.huanbi.width, 251.82);
assert.equal(logic.LEAKAGE_CONTROL_COMPARE_CARDS.tongbi.width, 260.58);

assert.deepEqual(logic.buildLeakageControlSummaryQuery({
  monthValue: '2026-07-01',
}), {
  startTime: '2026-07-01 00:00:00',
  endTime: '2026-07-31 23:59:59',
});

assert.deepEqual(logic.buildLeakageControlSummaryQuery({
  month: '2026-07-01',
}), {
  startTime: '2026-07-01 00:00:00',
  endTime: '2026-07-31 23:59:59',
});

assert.deepEqual(logic.buildLeakageControlSummaryQuery({
  now: '2026-07-10T12:00:00',
}), {
  startTime: '2026-06-01 00:00:00',
  endTime: '2026-06-30 23:59:59',
});

assert.deepEqual(logic.buildLeakageControlSummaryQuery({
  now: '2026-01-10T12:00:00',
}), {
  startTime: '2025-12-01 00:00:00',
  endTime: '2025-12-31 23:59:59',
});

assert.deepEqual(logic.buildLeakageControlSummaryQuery({
  now: '2024-03-10T12:00:00',
}), {
  startTime: '2024-02-01 00:00:00',
  endTime: '2024-02-29 23:59:59',
});

assert.deepEqual(logic.buildLeakageControlSummaryQuery({
  startTime: '2026-05-01 00:00:00',
  endTime: '2026-05-31 23:59:59',
}), {
  startTime: '2026-05-01 00:00:00',
  endTime: '2026-05-31 23:59:59',
});

const summaryModel = logic.buildLeakageControlModelFromSummary({
  statMonth: '2026-06',
  averageLeakRate: '12.345',
  monthOnMonthValue: '-1.236',
  yearOnYearValue: '2.345',
});

assert.equal(summaryModel.yearValue, '2026-06');
assert.equal(summaryModel.metric.value, 12.35);
assert.equal(summaryModel.metric.unit, '%');
assert.equal(summaryModel.compares[0].value, -1.24);
assert.equal(summaryModel.compares[0].trend, 'down');
assert.equal(summaryModel.compares[0].showTrend, false);
assert.equal(summaryModel.compares[1].value, 2.35);
assert.equal(summaryModel.compares[1].trend, 'up');
assert.equal(summaryModel.compares[1].showTrend, true);

const microNegativeSummaryModel = logic.buildLeakageControlModelFromSummary({
  statMonth: '2026-06',
  averageLeakRate: 1,
  monthOnMonthValue: -0.004,
  yearOnYearValue: -0.004,
});
assert.equal(microNegativeSummaryModel.compares[0].trend, 'down');
assert.equal(microNegativeSummaryModel.compares[1].trend, 'down');

const emptySummaryModel = logic.buildLeakageControlModelFromSummary({});
assert.equal(emptySummaryModel.metric.value, logic.DEFAULT_LEAKAGE_CONTROL_MODEL.metric.value);
assert.equal(emptySummaryModel.compares[0].value, logic.DEFAULT_LEAKAGE_CONTROL_MODEL.compares[0].value);
assert.equal(emptySummaryModel.compares[1].value, logic.DEFAULT_LEAKAGE_CONTROL_MODEL.compares[1].value);

const explicitZeroSummaryModel = logic.buildLeakageControlModelFromSummary({
  statMonth: '2026-06',
  averageLeakRate: 0,
  monthOnMonthValue: 0,
  yearOnYearValue: 0,
});
assert.equal(explicitZeroSummaryModel.metric.value, 0);
assert.equal(explicitZeroSummaryModel.compares[0].value, 0);
assert.equal(explicitZeroSummaryModel.compares[0].trend, 'down');
assert.equal(explicitZeroSummaryModel.compares[0].dotType, 'green');
assert.equal(explicitZeroSummaryModel.compares[1].value, 0);
assert.equal(explicitZeroSummaryModel.compares[1].trend, 'down');
assert.equal(explicitZeroSummaryModel.compares[0].showTrend, false);
assert.equal(explicitZeroSummaryModel.compares[1].showTrend, false);
assert.equal(
  logic.resolveLeakageControlCompareBg('tongbi', { value: undefined }),
  tbDownBgAssetPath,
);

const malformedSummaryModel = logic.buildLeakageControlModelFromSummary({
  statMonth: '2026-06',
  averageLeakRate: '-',
  monthOnMonthValue: ' ',
  yearOnYearValue: 'N/A',
});
assert.equal(malformedSummaryModel.metric.value, logic.DEFAULT_LEAKAGE_CONTROL_MODEL.metric.value);
assert.equal(malformedSummaryModel.compares[0].value, logic.DEFAULT_LEAKAGE_CONTROL_MODEL.compares[0].value);
assert.equal(malformedSummaryModel.compares[1].value, logic.DEFAULT_LEAKAGE_CONTROL_MODEL.compares[1].value);

console.log('LeakageControl logic tests passed');
