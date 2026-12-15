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
  USERBASE_TITLE,
  USERBASE_TOTAL,
  DEFAULT_USERBASE_DATA,
  DEFAULT_USERBASE_STATE,
  EMPTY_USERBASE_STATE,
  normalizeUserbaseData,
  normalizeUserbaseTotal,
  buildUserbaseData,
};`,
);

const logic = moduleFactory();

assert.strictEqual(logic.USERBASE_TITLE, '用户规模');
assert.strictEqual(logic.USERBASE_TOTAL, 20029);
assert.strictEqual(logic.DEFAULT_USERBASE_STATE.total, 20029);
assert.deepStrictEqual(logic.EMPTY_USERBASE_STATE, { total: 0, data: [] });

const defaultData = logic.normalizeUserbaseData();
assert.strictEqual(defaultData.length, 4);
assert.deepStrictEqual(
  defaultData.map((item) => item.name),
  ['居民用户', '生产企业用户', '机关单位用户', '商业用户'],
);
assert.strictEqual(
  defaultData.reduce((sum, item) => sum + item.value, 0),
  20029,
);

const customData = logic.normalizeUserbaseData([
  { key: 'custom', name: '自定义用户', value: '42' },
]);
assert.deepStrictEqual(customData, [
  { key: 'custom', name: '自定义用户', value: 42 },
]);

const fallbackData = logic.normalizeUserbaseData([{ value: 'bad' }]);
assert.strictEqual(fallbackData[0].name, '居民用户');
assert.strictEqual(fallbackData[0].value, 5007);
assert.deepStrictEqual(logic.normalizeUserbaseData([]), []);

assert.strictEqual(logic.normalizeUserbaseTotal('300'), 300);
assert.strictEqual(logic.normalizeUserbaseTotal('bad'), 20029);

const apiData = logic.buildUserbaseData({
  totalCount: '42',
  items: [
    {
      userType: '1',
      userTypeName: '工业用水户',
      count: '9',
      rate: 21.43,
    },
    {
      userType: '',
      userTypeName: '未分类',
      count: '1',
      rate: 2.38,
    },
  ],
});

assert.strictEqual(apiData.total, 42);
assert.deepStrictEqual(apiData.data, [
  { key: '1', name: '工业用水户', value: 9 },
  { key: '未分类', name: '未分类', value: 1 },
]);

const emptyApiData = logic.buildUserbaseData({ totalCount: '0', items: [] });
assert.deepStrictEqual(emptyApiData, { total: 0, data: [] });

const failedApiData = logic.buildUserbaseData();
assert.deepStrictEqual(failedApiData, { total: 0, data: [] });

console.log('Userbase logic tests passed');
