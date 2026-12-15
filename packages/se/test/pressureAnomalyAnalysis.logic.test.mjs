import test from 'node:test';
import assert from 'node:assert/strict';

import {
  buildPressureAnomalyCard,
  normalizePressureAnomalyCards,
  normalizePressureAnomalyRankItems,
  PERIOD_ITEMS,
} from '../src/PressureAnomalyAnalysis/logic.js';

test('pressure anomaly analysis exposes the expected period tabs', () => {
  assert.deepEqual(PERIOD_ITEMS, [
    { key: 'today', label: '今日' },
    { key: 'week', label: '近7日' },
    { key: 'custom', label: '自定义' },
  ]);
});

test('normalizePressureAnomalyRankItems sorts rows and assigns figma themes', () => {
  const result = normalizePressureAnomalyRankItems([
    { facilityName: 'B点', summaryCount: 2 },
    { facilityName: 'A点', summaryCount: 8 },
    { facilityName: 'C点', summaryCount: 4 },
  ]);

  assert.deepEqual(result.map((item) => item.label), ['A点', 'C点', 'B点']);
  assert.deepEqual(result.map((item) => item.theme), ['gold', 'blue', 'orange']);
  assert.equal(result[0].progress, 100);
  assert.equal(result[2].unit, '次');
});

test('buildPressureAnomalyCard maps backend fields to point card fields with MPa units', () => {
  const result = buildPressureAnomalyCard({
    facilityName: '一号压力点',
    ruleCalTypeName: '限值报警',
    abnormalValue: '83.4',
    passRangeLe: '100',
    passRangeGe: '10',
  });

  assert.equal(result.title, '一号压力点');
  assert.equal(result.items[0].value, '限值报警');
  assert.equal(result.items[1].value, '83.4MPa');
  assert.equal(result.items[2].value, '100MPa');
  assert.equal(result.items[3].value, '10MPa');
});

test('normalizePressureAnomalyCards preserves one card per backend row', () => {
  const result = normalizePressureAnomalyCards([
    { id: 1, facilityName: '点位1' },
    { id: 2, facilityName: '点位2' },
  ]);

  assert.equal(result.length, 2);
  assert.equal(result[0].title, '点位1');
  assert.equal(result[1].title, '点位2');
});
