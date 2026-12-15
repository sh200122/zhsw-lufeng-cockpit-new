import test from 'node:test';
import assert from 'node:assert/strict';

import {
  buildProductionOverviewData,
  getProductionWaterInfoQueryParams,
  resolveFirstFacility,
} from '../src/ProductionOverviewCards/logic.js';

test('resolveFirstFacility picks first row from data.rows', () => {
  const result = resolveFirstFacility({
    rows: [{ id: '1001', name: '青羊山水厂' }],
  });

  assert.deepEqual(result, { id: '1001', name: '青羊山水厂' });
});

test('build production waterInfo query params for today', () => {
  const result = getProductionWaterInfoQueryParams('152484172605782028', '2026-06-30 12:34:56');

  assert.deepEqual(result, {
    startTime: '2026-06-30 00:00:00',
    endTime: '2026-06-30 23:59:59',
    timeType: 1,
    collectFrequency: 'day',
    facilityId: '152484172605782028',
  });
});

test('buildProductionOverviewData maps facility, water info and realtime factors', () => {
  const result = buildProductionOverviewData({
    facility: { id: '152484172605782028', name: '青羊山水厂' },
    waterInfo: {
      totalWaterSupply: '1234.5',
      totalWaterSupplyDeal: '5678.9',
    },
    factorRows: [
      { monitorItemCode: 'w_pressure_out', formatValue: '0.32', unit: 'MPa' },
      { monitorItemCode: 'w_wq_in_yulv', formatValue: '0.23', unit: 'mg/L' },
      { monitorItemCode: 'w_wq_in_zd', formatValue: '0.56', unit: 'NTU' },
      { monitorItemCode: 'w_wq_in_ph', formatValue: '7.11', unit: '' },
      { monitorItemCode: 'w_wq_out_yulv', formatValue: '0.18', unit: 'mg/L' },
      { monitorItemCode: 'w_wq_out_zd', formatValue: '0.42', unit: 'NTU' },
      { monitorItemCode: 'w_wq_out_ph', formatValue: '7.02', unit: '' },
    ],
  });

  assert.deepEqual(result, {
    title: '青羊山水厂',
    totalWaterSupply: 1234.5,
    totalWaterSupplyDeal: 5678.9,
    loadRatio: 21.74,
    outPressure: { value: '0.32', unit: 'MPa' },
    inQuality: {
      residualChlorine: { value: '0.23', unit: 'mg/L' },
      turbidity: { value: '0.56', unit: 'NTU' },
      ph: { value: '7.11', unit: '' },
    },
    outQuality: {
      residualChlorine: { value: '0.18', unit: 'mg/L' },
      turbidity: { value: '0.42', unit: 'NTU' },
      ph: { value: '7.02', unit: '' },
    },
  });
});

test('buildProductionOverviewData calculates load ratio from totalWaterSupply and totalWaterSupplyDeal', () => {
  const result = buildProductionOverviewData({
    facility: { id: '152484172605782028', name: '青羊山水厂' },
    waterInfo: {
      totalWaterSupply: '12.34',
      totalWaterSupplyDeal: '56.78',
    },
    factorRows: [],
  });

  assert.equal(result.loadRatio, 21.73);
});

test('buildProductionOverviewData falls back when design capacity is missing or zero', () => {
  const missingResult = buildProductionOverviewData({
    facility: null,
    waterInfo: {
      totalWaterSupply: '12.34',
      totalWaterSupplyDeal: '',
    },
    factorRows: [],
  });

  const zeroResult = buildProductionOverviewData({
    facility: null,
    waterInfo: {
      totalWaterSupply: '12.34',
      totalWaterSupplyDeal: '0',
    },
    factorRows: [],
  });

  assert.equal(missingResult.loadRatio, '-');
  assert.equal(zeroResult.loadRatio, '-');
});
