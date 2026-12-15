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
  WORK_ORDER_ACCEPTANCE_TITLE,
  DEFAULT_WORK_ORDER_ACCEPTANCE_ROWS,
  normalizeWorkOrderAcceptanceRows,
  normalizeWorkOrderAcceptanceDetail,
};`,
);

const logic = moduleFactory();

assert.strictEqual(logic.WORK_ORDER_ACCEPTANCE_TITLE, '工单受理');
assert.strictEqual(logic.DEFAULT_WORK_ORDER_ACCEPTANCE_ROWS.length, 9);

const defaults = logic.normalizeWorkOrderAcceptanceRows();
assert.strictEqual(defaults.length, 9);
assert.strictEqual(defaults[0].left.label, '来电电话');
assert.strictEqual(defaults[8].wide.label, '受理备注');

const controlledRows = logic.normalizeWorkOrderAcceptanceRows([
  {
    left: { key: 'a', label: 'A', value: '1' },
    right: { key: 'b', label: 'B', value: '2' },
  },
]);
assert.deepStrictEqual(controlledRows, [
  {
    left: { key: 'a', label: 'A', value: '1' },
    right: { key: 'b', label: 'B', value: '2' },
  },
]);

const columns = logic.normalizeWorkOrderAcceptanceRows([
  [
    { key: 'left-1', label: '左1', value: 'L1' },
    { key: 'wide', label: '宽', value: 'W', wide: true },
  ],
  [
    { key: 'right-1', label: '右1', value: 'R1' },
  ],
]);
assert.deepStrictEqual(columns, [
  {
    left: { key: 'left-1', label: '左1', value: 'L1' },
    right: { key: 'right-1', label: '右1', value: 'R1' },
  },
  {
    wide: { key: 'wide', label: '宽', value: 'W', wide: true },
  },
]);

const detailRows = logic.normalizeWorkOrderAcceptanceDetail({
  callIncomingMobile: '13900000000',
  callIncomingCaller: '张三',
  callHappendTime: '2026-07-09 08:30:00',
  callReflectArea: '东区',
  callReflectSource: '用户来电',
  customerCode: 'CUS-001',
  userCode: 'USER-001',
  callAddress: '示例地址',
  callContacts: '李四',
  callReflectType: '用户求助/水压',
  callLevel: '一级',
  callContactsMobile: '13800000000',
  callTransferFlag: '1',
  processEndTime: '2026-07-09 09:30:00',
  callAppointment: '2026-07-09 10:00:00',
  callAcceptDeptName: '东区维修队',
  callMemo: '已受理',
});

assert.strictEqual(detailRows.length, 9);
assert.strictEqual(detailRows[0].left.value, '13900000000');
assert.strictEqual(detailRows[0].right.value, '张三');
assert.strictEqual(detailRows[1].left.value, '2026-07-09 08:30:00');
assert.strictEqual(detailRows[2].right.value, 'CUS-001');
assert.strictEqual(detailRows[4].right.value, '用户求助/水压');
assert.strictEqual(detailRows[6].left.value, '是');
assert.strictEqual(detailRows[8].wide.value, '已受理');

const categoryFallbackRows = logic.normalizeWorkOrderAcceptanceDetail({
  callReflectType: ' 用户求助 ',
  callReflectContent: ' 水压 ',
});
assert.strictEqual(categoryFallbackRows[4].right.value, '用户求助/水压');
assert.strictEqual(categoryFallbackRows[8].wide.value, '水压');

const fallbackRows = logic.normalizeWorkOrderAcceptanceDetail({
  userCode: 'USER-002',
  callTransferFlag: ' FALSE ',
  callDetail: '详情描述',
});
assert.strictEqual(fallbackRows[2].right.value, 'USER-002');
assert.strictEqual(fallbackRows[6].left.value, '否');
assert.strictEqual(fallbackRows[8].wide.value, '详情描述');

console.log('WorkOrderAcceptance logic tests passed');
