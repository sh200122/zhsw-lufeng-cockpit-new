import test from 'node:test';
import assert from 'node:assert/strict';
import {
  matchesOutletFlowNowFactor,
  resolveOutletFlowNowValue,
} from '../src/CSMap/utils/facilityMapDotMonitor.js';

test('matchesOutletFlowNowFactor detects outlet instantaneous flow codes', () => {
  assert.equal(matchesOutletFlowNowFactor({ monitorItemCode: 'w_wv_out_now' }), true);
  assert.equal(matchesOutletFlowNowFactor({ factorCode: 'w_flow_now_out2' }), true);
  assert.equal(matchesOutletFlowNowFactor({ monitorItemCode: 'w_wv_out_total' }), false);
});

test('resolveOutletFlowNowValue reads flowValues from facilityMapDot payload', () => {
  const result = resolveOutletFlowNowValue({
    flowValues: [
      {
        monitorItemCode: 'w_wv_out_total',
        value: '12541.95',
        unit: '万吨',
      },
      {
        monitorItemCode: 'w_wv_out_now',
        factorName: '出水瞬时流量',
        value: '1.81',
        unit: 'm³/h',
      },
    ],
  });

  assert.deepEqual(result, {
    value: '1.81',
    unit: 'm³/h',
  });
});

test('resolveOutletFlowNowValue falls back to factorValues', () => {
  const result = resolveOutletFlowNowValue({
    factorValues: [
      {
        monitorItemName: '出水量-瞬时',
        value: '2.50',
        unit: 'm³/h',
      },
    ],
  });

  assert.deepEqual(result, {
    value: '2.50',
    unit: 'm³/h',
  });
});
