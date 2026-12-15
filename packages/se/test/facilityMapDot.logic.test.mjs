import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FACILITY_MAP_DOT_API,
  FACILITY_MAP_DOT_ALL_SUBTYPES,
  buildFacilityMapDotLayerConfigs,
  buildFacilityMapDotParams,
  flattenFacilityMapDotItem,
  isFacilityMapDotApi,
  mergeFacilityMapDotLayers,
  normalizeFacilityMapDotList,
  resolveFacilityMapDotToggleKey,
} from '../src/CSMap/utils/facilityMapDot.js';

test('isFacilityMapDotApi detects facility map dot endpoint', () => {
  assert.equal(isFacilityMapDotApi(FACILITY_MAP_DOT_API), true);
  assert.equal(isFacilityMapDotApi('/cloud/device/sdk/factor/realTime/deviceValues'), false);
});

test('buildFacilityMapDotParams uses default facilitySubTypes', () => {
  assert.deepEqual(buildFacilityMapDotParams({}), {
    monitorItemCodes: [],
    waterPlantFacilityIds: [],
    facilitySubTypes: FACILITY_MAP_DOT_ALL_SUBTYPES,
  });
});

test('flattenFacilityMapDotItem maps flowValues to factorValues and facilityId', () => {
  const item = flattenFacilityMapDotItem({
    facilityId: '152484172605782028',
    facilityName: '青羊山水厂',
    facilityTypeCode: 'water_supply_plant',
    realStatus: 'online',
    onAlarm: false,
    geometryInfo: {
      coordType: 'wgs84',
      lngLats: '102.088348,25.149451',
      type: 'point',
    },
    flowValues: [
      {
        monitorItemCode: 'w_wv_out_now',
        factorName: '出水瞬时流量',
        value: '1.81',
        unit: 'm³/h',
      },
    ],
  });

  assert.equal(item.id, '152484172605782028');
  assert.equal(item.facilityId, '152484172605782028');
  assert.equal(item.name, '青羊山水厂');
  assert.equal(item.factorValues.length, 1);
  assert.equal(item.factorValues[0].value, '1.81');
  assert.equal(item.onAlarm, false);
});

test('normalizeFacilityMapDotList filters by toggleKey facilityTypeCode', () => {
  const res = normalizeFacilityMapDotList(
    {
      result: 0,
      data: [
        {
          facilityId: 'plant-1',
          facilityTypeCode: 'water_supply_plant',
          facilityName: '水厂',
          geometryInfo: { lngLats: '102.1,25.1', type: 'point' },
          flowValues: [],
        },
        {
          facilityId: 'pump-1',
          facilityTypeCode: 'gs_pump_station',
          facilityName: '泵站',
          geometryInfo: { lngLats: '102.2,25.2', type: 'point' },
          flowValues: [],
        },
        {
          facilityId: 'no-geo',
          facilityTypeCode: 'water_supply_plant',
          facilityName: '无坐标',
          flowValues: [],
        },
      ],
    },
    undefined,
    { toggleKey: 'waterPlant' },
  );

  assert.equal(res.data.length, 1);
  assert.equal(res.data[0].facilityId, 'plant-1');
});

test('resolveFacilityMapDotToggleKey reads toggleKey and infers from id', () => {
  assert.equal(resolveFacilityMapDotToggleKey({ toggleKey: 'pipeline' }), 'pipeline');
  assert.equal(resolveFacilityMapDotToggleKey({ id: 'WATER_PLANT_MONITOR' }), 'waterPlant');
  assert.equal(resolveFacilityMapDotToggleKey({ id: 'GSBZJCD' }), 'pumpStation');
});

test('buildFacilityMapDotLayerConfigs uses per-layer facilitySubTypes', () => {
  const layers = buildFacilityMapDotLayerConfigs();
  assert.equal(layers.length, 5);
  assert.deepEqual(layers.find((item) => item.toggleKey === 'waterPlant')?.params.facilitySubTypes, [
    'water_supply_plant',
  ]);
  assert.deepEqual(layers.find((item) => item.toggleKey === 'pipeline')?.params.facilitySubTypes, [
    'line',
    'water_supply_line',
    'raw_water_line',
  ]);
  assert.deepEqual(layers.find((item) => item.toggleKey === 'network')?.params.facilitySubTypes, [
    'point',
    'water_supply_point',
    'raw_water_point',
  ]);
  assert.deepEqual(layers.find((item) => item.toggleKey === 'pumpStation')?.params.facilitySubTypes, [
    'gs_pump_station',
  ]);
  assert.deepEqual(
    layers.find((item) => item.toggleKey === 'originalWaterPumpStation')?.params.facilitySubTypes,
    ['raw_water_pump_station'],
  );
});

test('mergeFacilityMapDotLayers appends missing toggle layers only', () => {
  const merged = mergeFacilityMapDotLayers([
    {
      type: 'DeviceLayer',
      id: 'WATER_PLANT_MONITOR',
      toggleKey: 'waterPlant',
      url: FACILITY_MAP_DOT_API,
    },
  ]);

  assert.equal(merged.length, 5);
  assert.equal(merged.filter((item) => item.toggleKey === 'waterPlant').length, 1);
});
