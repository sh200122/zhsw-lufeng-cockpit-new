const test = require('node:test');
const assert = require('node:assert/strict');
const { applyLayerToggleVisibility } = require('../src/CSMap/utils/layerToggle.js');

function resolveToggleKey(layer, activeKeys) {
  const [result] = applyLayerToggleVisibility([layer], activeKeys, {
    configuredKeys: activeKeys,
  });
  return result.show ? 'visible' : 'hidden';
}

test('PumpStationLayer with raw_water_pump_station maps to rawPumpStation', () => {
  const layer = {
    type: 'PumpStationLayer',
    id: 'raw_water_pump_station',
    name: '原水泵站',
  };

  assert.equal(resolveToggleKey(layer, ['rawPumpStation']), 'visible');
  assert.equal(resolveToggleKey(layer, ['pump']), 'hidden');
});

test('FacilityLayer with raw_water_pump_station code maps to rawPumpStation', () => {
  const layer = {
    type: 'FacilityLayer',
    code: 'raw_water_pump_station',
    name: '泵站',
  };

  assert.equal(resolveToggleKey(layer, ['rawPumpStation']), 'visible');
  assert.equal(resolveToggleKey(layer, ['pump']), 'hidden');
});

test('FacilityLayer gs pump station still maps to pump', () => {
  const layer = {
    type: 'FacilityLayer',
    code: 'gs_pump_station',
    name: '供水泵站',
  };

  assert.equal(resolveToggleKey(layer, ['rawPumpStation']), 'hidden');
  assert.equal(resolveToggleKey(layer, ['pump']), 'visible');
});

test('DeviceLayer raw_water_pump_station monitor maps to originalWaterPumpStation only', () => {
  const layer = {
    type: 'DeviceLayer',
    id: 'RAW_PUMP_STATION_MONITOR',
    name: '原水泵站监测点',
  };

  assert.equal(resolveToggleKey(layer, ['originalWaterPumpStation']), 'visible');
  assert.equal(resolveToggleKey(layer, ['rawPumpStation']), 'hidden');
});

test('applyLayerLabelVisibility disables layer label props', () => {
  const { applyLayerLabelVisibility } = require('../src/CSMap/utils/layerToggle.js');
  const layers = [
    { type: 'FacilityLayer', label: true, showLabel: true },
    {
      type: 'GroupLayer',
      children: [{ type: 'DeviceLayer', label: { show: true } }],
    },
  ];

  const result = applyLayerLabelVisibility(layers, false);
  assert.equal(result[0].label, false);
  assert.equal(result[0].showLabel, false);
  assert.equal(result[1].children[0].label, false);
  assert.equal(result[1].children[0].showLabel, false);
  assert.equal(applyLayerLabelVisibility(layers, true), layers);
});
