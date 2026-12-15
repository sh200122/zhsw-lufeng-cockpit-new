const assert = require('assert');
const fs = require('fs');
const path = require('path');

const logicPath = path.join(__dirname, '../src/PressurePointOverviewList/logic.js');
const source = fs
  .readFileSync(logicPath, 'utf8')
  .replace(/export const /g, 'const ');

const { CUSTOMER_SERVICE_WORK_ORDER_TITLE } = new Function(`${source}
return {
  CUSTOMER_SERVICE_WORK_ORDER_TITLE,
};`)();

assert.strictEqual(CUSTOMER_SERVICE_WORK_ORDER_TITLE, '客服工单');

console.log('pressurePointOverviewList.logic.test.cjs passed');
