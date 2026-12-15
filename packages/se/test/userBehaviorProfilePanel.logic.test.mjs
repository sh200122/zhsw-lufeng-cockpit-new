import test from 'node:test';
import assert from 'node:assert/strict';

import {
  USER_BEHAVIOR_PROFILE_TABS,
  DEFAULT_BEHAVIOR_TAB,
  COMPLAINT_STATUS_ITEMS,
  buildComplaintBehaviorPanelData,
} from '../src/UserBehaviorProfilePanel/logic.js';

test('user behavior profile exposes figma tab order and default active tab', () => {
  assert.deepEqual(
    USER_BEHAVIOR_PROFILE_TABS.map((item) => item.label),
    ['用水特征', '客诉行为', '履约行为'],
  );
  assert.equal(DEFAULT_BEHAVIOR_TAB, 'complaintBehavior');
});

test('complaint behavior panel data preserves summary rank status and markers', () => {
  const result = buildComplaintBehaviorPanelData();

  assert.deepEqual(
    COMPLAINT_STATUS_ITEMS.map((item) => item.label),
    ['待派发(1)', '待处置(2)', '待办结(1)', '已答复(1)', '已封存(1)'],
  );
  assert.equal(result.summary.total, '240');
  assert.equal(result.summary.items.length, 3);
  assert.equal(result.rankItems.length, 5);
  assert.equal(result.statusItems.length, 5);
  assert.ok(result.mapMarkers.some((item) => item.status === 'pendingDispatch'));
});
