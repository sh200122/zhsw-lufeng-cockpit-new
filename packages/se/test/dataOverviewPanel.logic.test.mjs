import test from 'node:test';
import assert from 'node:assert/strict';

import { buildDataOverviewItems } from '../src/DataOverviewPanel/logic.js';

test('buildDataOverviewItems maps paired in/out water-quality factors by row', () => {
  const result = buildDataOverviewItems([
    { monitorItemCode: 'w_wq_in_cod', formatValue: '88.12', unit: 'mg/L' },
    { monitorItemCode: 'w_wq_out_cod', formatValue: '22.46', unit: 'mg/L' },
    { monitorItemCode: 'w_wq_in_yulv', formatValue: '0.23', unit: 'mg/L' },
    { monitorItemCode: 'w_wq_in_zd', formatValue: '0.56', unit: 'NTU' },
    { monitorItemCode: 'w_wq_in_ph', formatValue: '7.11', unit: '' },
    { monitorItemCode: 'w_wq_out_yulv', formatValue: '0.18', unit: 'mg/L' },
    { monitorItemCode: 'w_wq_out_zd', formatValue: '0.42', unit: 'NTU' },
    { monitorItemCode: 'w_wq_out_ph', formatValue: '7.02', unit: '' },
  ]);

  assert.deepEqual(result, [
    { label: '进水COD', value: '88.12', unit: 'mg/L', monitorItemCode: 'w_wq_in_cod' },
    { label: '出水COD', value: '22.46', unit: 'mg/L', monitorItemCode: 'w_wq_out_cod' },
    { label: '进水余氯', value: '0.23', unit: 'mg/L', monitorItemCode: 'w_wq_in_yulv' },
    { label: '出水余氯', value: '0.18', unit: 'mg/L', monitorItemCode: 'w_wq_out_yulv' },
    { label: '进水浊度', value: '0.56', unit: 'NTU', monitorItemCode: 'w_wq_in_zd' },
    { label: '出水浊度', value: '0.42', unit: 'NTU', monitorItemCode: 'w_wq_out_zd' },
    { label: '进水PH', value: '7.11', unit: '', monitorItemCode: 'w_wq_in_ph' },
    { label: '出水PH', value: '7.02', unit: '', monitorItemCode: 'w_wq_out_ph' },
  ]);
});

test('buildDataOverviewItems keeps paired slots even when some factors are missing', () => {
  const result = buildDataOverviewItems([
    { monitorItemCode: 'w_wq_in_yulv', formatValue: '0.23', unit: 'mg/L' },
    { monitorItemCode: 'w_wq_out_yulv', formatValue: '0.18', unit: 'mg/L' },
  ]);

  assert.deepEqual(result, [
    {
      label: '进水COD',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_in_cod',
    },
    {
      label: '出水COD',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_out_cod',
    },
    {
      label: '进水余氯',
      value: '0.23',
      unit: 'mg/L',
      monitorItemCode: 'w_wq_in_yulv',
    },
    {
      label: '出水余氯',
      value: '0.18',
      unit: 'mg/L',
      monitorItemCode: 'w_wq_out_yulv',
    },
    {
      label: '进水浊度',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_in_zd',
    },
    {
      label: '出水浊度',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_out_zd',
    },
    {
      label: '进水PH',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_in_ph',
    },
    {
      label: '出水PH',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_out_ph',
    },
  ]);
});

test('buildDataOverviewItems returns fixed paired slots when no factor data exists', () => {
  const result = buildDataOverviewItems([]);

  assert.deepEqual(result, [
    {
      label: '进水COD',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_in_cod',
    },
    {
      label: '出水COD',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_out_cod',
    },
    {
      label: '进水余氯',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_in_yulv',
    },
    {
      label: '出水余氯',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_out_yulv',
    },
    {
      label: '进水浊度',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_in_zd',
    },
    {
      label: '出水浊度',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_out_zd',
    },
    {
      label: '进水PH',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_in_ph',
    },
    {
      label: '出水PH',
      value: '-',
      unit: '',
      monitorItemCode: 'w_wq_out_ph',
    },
  ]);
});
