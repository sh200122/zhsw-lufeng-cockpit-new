const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const sourcePath = path.join(__dirname, 'logic.js');
const source = fs
  .readFileSync(sourcePath, 'utf8')
  .replace(/export const /g, 'const ')
  .replace(/export function /g, 'function ')
  .concat('\nmodule.exports = { DEFAULT_BAR_COLORS, DEFAULT_LINE_COLORS, DEFAULT_LEGEND, DEFAULT_DATA, hexToRgba, resolveYAxisIndex, pickColor, resolveBarSeriesConfig, resolveLineSeriesConfig, normalizeData, resolveLineData, normalizeSeriesValue, buildBarGradient, hasRightYAxis };');

const sandbox = { module: { exports: {} }, exports: {} };
vm.runInNewContext(source, sandbox, { filename: sourcePath });

const {
  DEFAULT_BAR_COLORS,
  DEFAULT_LINE_COLORS,
  hexToRgba,
  resolveYAxisIndex,
  pickColor,
  resolveBarSeriesConfig,
  resolveLineSeriesConfig,
  normalizeData,
  resolveLineData,
  normalizeSeriesValue,
  buildBarGradient,
  hasRightYAxis,
} = sandbox.module.exports;

assert.strictEqual(
  JSON.stringify(DEFAULT_BAR_COLORS),
  JSON.stringify(['#7996ff', '#1cc6ff']),
);
assert.strictEqual(
  JSON.stringify(DEFAULT_LINE_COLORS),
  JSON.stringify(['#ffb737', '#1fc678']),
);
assert.strictEqual(hexToRgba('#1cc6ff', 0.5), 'rgba(28, 198, 255, 0.5)');
assert.strictEqual(hexToRgba('#1cc6ff80', 0.5), 'rgba(28, 198, 255, 0.25098039215686274)');
assert.strictEqual(hexToRgba('rgb(28, 198, 255)', 0.5), 'rgba(28, 198, 255, 0.5)');
assert.strictEqual(hexToRgba('hsl(196, 100%, 55%)', 0.5), 'rgba(26, 194, 255, 0.5)');
assert.strictEqual(hexToRgba('bad-color', 0.5), null);
assert.strictEqual(hexToRgba('#1cc6ff', 2), 'rgb(28, 198, 255)');
assert.strictEqual(hexToRgba('#1cc6ff', NaN), 'rgb(28, 198, 255)');
assert.strictEqual(hexToRgba('#1cc6ff', undefined), 'rgba(28, 198, 255, 1)');
assert.strictEqual(resolveYAxisIndex({ useRightYAxis: true }), 1);
assert.strictEqual(resolveYAxisIndex({ useRightYAxis: 'false' }), 0);
assert.strictEqual(resolveYAxisIndex({ useRightYAxis: 'true' }), 1);
assert.strictEqual(resolveYAxisIndex({ useRightYAxis: 'TRUE' }), 1);
assert.strictEqual(resolveYAxisIndex({ useRightYAxis: '1' }), 1);
assert.strictEqual(resolveYAxisIndex({ useRightYAxis: 1 }), 1);
assert.strictEqual(resolveYAxisIndex({ yAxisIndex: 1 }), 1);
assert.strictEqual(resolveYAxisIndex({ yAxisIndex: '1' }), 1);
assert.strictEqual(resolveYAxisIndex({ yAxisIndex: true }), 0);
assert.strictEqual(resolveYAxisIndex({ yAxisIndex: '' }), 0);
assert.strictEqual(resolveYAxisIndex({}), 0);
assert.strictEqual(resolveYAxisIndex(null), 0);
assert.strictEqual(pickColor([], DEFAULT_BAR_COLORS, 1), '#1cc6ff');
assert.strictEqual(pickColor([], [], 1), '#7996ff');

const data = [
  {
    name: '1',
    lastYearWater: 120,
    monthWater: 160,
    recoveryRate: 62,
    readingRate: 76,
  },
  {
    name: '2',
    lastYearWater: 130,
    monthWater: 170,
    recoveryRate: 64,
    readingRate: 78,
  },
];

const barConfig = resolveBarSeriesConfig({
  bars: [
    { name: 'last', key: 'lastYearWater', color: '#7996ff' },
    { name: 'month', key: 'monthWater', color: '#1cc6ff' },
  ],
});
assert.strictEqual(
  JSON.stringify(barConfig.map((item) => [item.name, item.key, item.yAxisIndex])),
  JSON.stringify([
    ['last', 'lastYearWater', 0],
    ['month', 'monthWater', 0],
  ]),
);

const oneBarConfig = resolveBarSeriesConfig({
  data: [{ name: 'one', values: [1] }],
});
assert.strictEqual(oneBarConfig.length, 1);
assert.strictEqual(resolveBarSeriesConfig({ data: [] }).length, 0);
assert.strictEqual(resolveBarSeriesConfig({ bars: [], data: [{ name: 'one', values: [1] }] }).length, 0);
assert.strictEqual(
  resolveBarSeriesConfig({ data: [{ name: 'one', values: [1] }], colors: [] })[0].color,
  '#7996ff',
);
assert.strictEqual(resolveBarSeriesConfig({ bars: [null] })[0].key, 'bar1');

const sparseBarConfig = resolveBarSeriesConfig({
  data: [
    { name: 'one', values: [1] },
    { name: 'two', values: [1, 2, 3] },
  ],
});
assert.strictEqual(sparseBarConfig.length, 3);
assert.strictEqual(
  resolveBarSeriesConfig({ bars: [], data: [{ name: 'one', bar1: 1, value2: 2 }] }).length,
  0,
);
assert.strictEqual(
  resolveBarSeriesConfig({ data: [{ name: 'one', bar0: 1, value1: 2 }] }).length,
  1,
);
const explicitKeyOverridesArrayBarConfig = resolveBarSeriesConfig({
  data: [{ name: 'one', values: [1], value1: 2 }],
});
assert.strictEqual(explicitKeyOverridesArrayBarConfig[0].key, 'value1');
assert.strictEqual(explicitKeyOverridesArrayBarConfig[0].hasExplicitKey, true);
const sparseKeyedOnlyBarConfig = resolveBarSeriesConfig({
  data: [{ name: 'one', bar3: 10 }],
});
assert.strictEqual(sparseKeyedOnlyBarConfig.length, 1);
assert.strictEqual(sparseKeyedOnlyBarConfig[0].key, 'bar3');
const sparseArrayBarConfig = resolveBarSeriesConfig({
  data: [{ name: 'one', values: [, , 10] }],
});
assert.strictEqual(sparseArrayBarConfig.length, 1);
assert.strictEqual(sparseArrayBarConfig[0].key, 'bar3');

const lineConfig = resolveLineSeriesConfig({
  lines: [
    { name: 'recovery', key: 'recoveryRate', yAxisIndex: 1 },
    { name: 'reading', key: 'readingRate', useRightYAxis: true },
  ],
  barCount: barConfig.length,
});
assert.strictEqual(
  JSON.stringify(lineConfig.map((item) => [item.name, item.key, item.yAxisIndex])),
  JSON.stringify([
    ['recovery', 'recoveryRate', 1],
    ['reading', 'readingRate', 1],
  ]),
);

const inferredLineConfigWithBars = resolveLineSeriesConfig({
  bars: [
    { name: 'last', key: 'lastYearWater' },
    { name: 'month', key: 'monthWater' },
    { name: 'plan', key: 'planWater' },
  ],
  lines: [{ key: 'recoveryRate' }],
  legend: ['last', 'month', 'plan', 'recovery'],
});
assert.strictEqual(inferredLineConfigWithBars[0].name, 'recovery');
assert.strictEqual(inferredLineConfigWithBars[0].yAxisIndex, 1);
assert.strictEqual(
  resolveLineSeriesConfig({ lines: [{ key: 'leftRate', yAxisIndex: 0 }] })[0].yAxisIndex,
  0,
);

const sparseLineConfig = resolveLineSeriesConfig({
  data: [
    { name: 'one', lineValues: [1] },
    { name: 'two', lineValues: [1, 2, 3] },
  ],
});
assert.strictEqual(sparseLineConfig.length, 3);
assert.strictEqual(
  resolveLineSeriesConfig({ lines: [], data: [{ name: 'one', line1: 1, rate2: 2 }] }).length,
  0,
);
assert.strictEqual(
  resolveLineSeriesConfig({ data: [{ name: 'one', line0: 1, rate1: 2 }] }).length,
  1,
);
const explicitKeyOverridesArrayLineConfig = resolveLineSeriesConfig({
  data: [{ name: 'one', lineValues: [1], rate1: 2 }],
});
assert.strictEqual(explicitKeyOverridesArrayLineConfig[0].key, 'rate1');
assert.strictEqual(explicitKeyOverridesArrayLineConfig[0].hasExplicitKey, true);
const sparseKeyedOnlyLineConfig = resolveLineSeriesConfig({
  data: [{ name: 'one', line2: 80 }],
});
assert.strictEqual(sparseKeyedOnlyLineConfig.length, 1);
assert.strictEqual(sparseKeyedOnlyLineConfig[0].key, 'line2');
const sparseArrayLineConfig = resolveLineSeriesConfig({
  data: [{ name: 'one', lineValues: [, 80] }],
});
assert.strictEqual(sparseArrayLineConfig.length, 1);
assert.strictEqual(sparseArrayLineConfig[0].key, 'line2');
assert.strictEqual(sparseLineConfig[0].yAxisIndex, 1);
assert.strictEqual(
  resolveLineSeriesConfig({ lines: [], data: [{ name: 'one', lineValues: [1] }] }).length,
  0,
);

const normalized = normalizeData(data, barConfig, lineConfig);
assert.strictEqual(
  JSON.stringify(normalized[0]),
  JSON.stringify({
    name: '1',
    barValues: [120, 160],
    lineValues: [62, 76],
  }),
);
assert.strictEqual(JSON.stringify(normalized[1].barValues), JSON.stringify([130, 170]));
assert.strictEqual(JSON.stringify(normalized[1].lineValues), JSON.stringify([64, 78]));

const keyedMissingData = normalizeData(
  [{ name: '1', values: [1, 2], lineValues: [3, 4] }],
  barConfig,
  lineConfig,
);
assert.strictEqual(JSON.stringify(keyedMissingData[0].barValues), JSON.stringify([1, 2]));
assert.strictEqual(JSON.stringify(keyedMissingData[0].lineValues), JSON.stringify([3, 4]));

const objectValueData = normalizeData(
  [
    {
      name: 1,
      values: [{ value: 11 }, { data: 22 }],
      lineValues: [{ value: 33 }, { data: 44 }],
    },
  ],
  resolveBarSeriesConfig({ data: [{ name: 1, values: [{ value: 11 }, { data: 22 }] }] }),
  resolveLineSeriesConfig({ data: [{ name: 1, lineValues: [{ value: 33 }, { data: 44 }] }] }),
);
assert.strictEqual(JSON.stringify(objectValueData[0].barValues), JSON.stringify([11, 22]));
assert.strictEqual(JSON.stringify(objectValueData[0].lineValues), JSON.stringify([33, 44]));

const arrayData = normalizeData(
  [{ label: 'A', values: [1, 2], lineValues: [3, 4] }],
  resolveBarSeriesConfig({ data: [{ label: 'A', values: [1, 2] }] }),
  resolveLineSeriesConfig({ data: [{ label: 'A', lineValues: [3, 4] }] }),
);
assert.strictEqual(
  JSON.stringify(arrayData[0]),
  JSON.stringify({
    name: 'A',
    barValues: [1, 2],
    lineValues: [3, 4],
  }),
);
assert.strictEqual(
  JSON.stringify(normalizeData([null], barConfig, lineConfig)[0]),
  JSON.stringify({
    name: '1',
    barValues: [null, null],
    lineValues: [null, null],
  }),
);
assert.strictEqual(
  JSON.stringify(
    normalizeData(
      [{ name: 'one', bar3: 10, line2: 80 }],
      sparseKeyedOnlyBarConfig,
      sparseKeyedOnlyLineConfig,
    )[0],
  ),
  JSON.stringify({
    name: 'one',
    barValues: [10],
    lineValues: [80],
  }),
);
assert.strictEqual(
  JSON.stringify(
    normalizeData(
      [{ name: 'one', value3: 12, rate2: 82 }],
      sparseKeyedOnlyBarConfig,
      sparseKeyedOnlyLineConfig,
    )[0],
  ),
  JSON.stringify({
    name: 'one',
    barValues: [12],
    lineValues: [82],
  }),
);
assert.strictEqual(
  JSON.stringify(
    normalizeData(
      [{ name: 'one', values: [, , 10], lineValues: [, 80] }],
      sparseArrayBarConfig,
      sparseArrayLineConfig,
    )[0],
  ),
  JSON.stringify({
    name: 'one',
    barValues: [10],
    lineValues: [80],
  }),
);

assert.strictEqual(
  JSON.stringify(resolveLineData({ data: [{ name: '1', value: 7 }] }, normalized, 0)),
  JSON.stringify([7, null]),
);
assert.strictEqual(
  JSON.stringify(resolveLineData({ data: [{ name: 1, value: 7 }] }, normalized, 0)),
  JSON.stringify([7, null]),
);
assert.strictEqual(
  JSON.stringify(
    resolveLineData(
      { data: [{ name: '1', value: 7 }, { name: '1', value: 8 }] },
      [{ name: '1' }, { name: '1' }],
      0,
    ),
  ),
  JSON.stringify([7, 8]),
);
assert.strictEqual(
  JSON.stringify(
    resolveLineData(
      { data: [null, { name: '1', value: 8 }] },
      [{ name: '1' }, { name: '1' }],
      0,
    ),
  ),
  JSON.stringify([null, 8]),
);
assert.strictEqual(
  JSON.stringify(
    resolveLineData(
      { data: [{ name: '1', dataIndex: 1, value: 8 }] },
      [{ name: '1' }, { name: '1' }],
      0,
    ),
  ),
  JSON.stringify([null, 8]),
);
assert.strictEqual(
  JSON.stringify(
    resolveLineData(
      { data: [{ dataIndex: 1, value: 8 }] },
      [{ name: '1' }, { name: '2' }],
      0,
    ),
  ),
  JSON.stringify([null, 8]),
);
assert.strictEqual(
  JSON.stringify(
    resolveLineData(
      { data: [{ dataIndex: '1', value: 8 }] },
      [{ name: '1' }, { name: '2' }],
      0,
    ),
  ),
  JSON.stringify([null, 8]),
);
assert.strictEqual(
  JSON.stringify(
    resolveLineData(
      { data: [{ dataIndex: 99, value: 12 }, 20, 30] },
      [{ name: '1' }, { name: '2' }, { name: '3' }],
      0,
    ),
  ),
  JSON.stringify([20, 30, null]),
);
assert.strictEqual(
  JSON.stringify(
    resolveLineData(
      {
        data: [
          { name: '1', dataIndex: 1, value: 8 },
          { name: '1', dataIndex: 1, value: 9 },
        ],
      },
      [{ name: '1' }, { name: '1' }],
      0,
    ),
  ),
  JSON.stringify([null, 8]),
);
assert.strictEqual(
  JSON.stringify(resolveLineData({ data: [{ name: '1', value: 7 }, null] }, normalized, 0)),
  JSON.stringify([7, null]),
);
assert.strictEqual(
  JSON.stringify(resolveLineData({ data: [{ value: 7, label: 'peak' }, 8] }, normalized, 0)),
  JSON.stringify([7, 8]),
);
assert.strictEqual(
  JSON.stringify(resolveLineData({ data: [{ name: '1', value: 7 }, 8] }, normalized, 0)),
  JSON.stringify([7, 8]),
);
assert.strictEqual(
  JSON.stringify(resolveLineData({ data: [{ name: '2', value: 8 }, 7] }, normalized, 0)),
  JSON.stringify([7, 8]),
);
assert.strictEqual(
  JSON.stringify(
    resolveLineData(
      { data: [10, { name: '3', value: 30 }, 20] },
      [{ name: '1' }, { name: '2' }, { name: '3' }],
      0,
    ),
  ),
  JSON.stringify([10, 20, 30]),
);
assert.strictEqual(
  JSON.stringify(
    resolveLineData(
      { data: [{ name: '2', value: 20 }, 10, 30] },
      [{ name: '1' }, { name: '2' }, { name: '3' }],
      0,
    ),
  ),
  JSON.stringify([10, 20, 30]),
);
assert.strictEqual(
  JSON.stringify(resolveLineData({ data: [{ value: 9 }, { value: 10 }] }, normalized, 0)),
  JSON.stringify([9, 10]),
);
assert.strictEqual(
  JSON.stringify(resolveLineData({}, normalized, 1)),
  JSON.stringify([76, 78]),
);

assert.strictEqual(
  hasRightYAxis({ barConfig, lineConfig }),
  true,
);
assert.strictEqual(
  hasRightYAxis({ barConfig, lineConfig: [{ yAxisIndex: 0 }] }),
  false,
);
assert.strictEqual(
  hasRightYAxis({ yAxisNameRight: '(%)', rightUnit: '%', barConfig, lineConfig: [{ yAxisIndex: 0 }] }),
  false,
);

const fakeEcharts = {
  graphic: {
    LinearGradient: function LinearGradient(x0, y0, x1, y1, colorStops) {
      return { x0, y0, x1, y1, colorStops };
    },
  },
};
const gradient = buildBarGradient('#1cc6ff', fakeEcharts);
assert.strictEqual(gradient.colorStops.length, 4);
assert.strictEqual(gradient.colorStops[1].color, '#1cc6ff');
assert.strictEqual(gradient.colorStops[3].color, 'rgba(28, 198, 255, 0)');
assert.strictEqual(buildBarGradient('#1cc6ff', {}), '#1cc6ff');
const cssVarGradient = buildBarGradient('var(--bar)', fakeEcharts);
assert.strictEqual(cssVarGradient.colorStops.length, 4);
assert.strictEqual(cssVarGradient.colorStops[0].color, 'var(--bar)');
assert.strictEqual(cssVarGradient.colorStops[3].color, 'var(--bar)');
const unsafeGradient = buildBarGradient('bad-color', fakeEcharts);
assert.strictEqual(unsafeGradient.colorStops.length, 4);
assert.strictEqual(unsafeGradient.colorStops[0].color, 'bad-color');
assert.strictEqual(unsafeGradient.colorStops[3].color, 'bad-color');
assert.strictEqual(normalizeSeriesValue({ value: 12 }), 12);
assert.strictEqual(normalizeSeriesValue('12.5'), 12.5);
assert.strictEqual(normalizeSeriesValue('85%'), 85);
assert.strictEqual(normalizeSeriesValue('--'), null);
assert.strictEqual(normalizeSeriesValue(''), null);
assert.strictEqual(normalizeSeriesValue(null), null);
assert.strictEqual(normalizeSeriesValue(false), null);
assert.strictEqual(normalizeSeriesValue([]), null);

console.log('MultiBarLineChart logic tests passed');
