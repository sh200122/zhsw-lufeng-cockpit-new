import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEVICE_VALUES_ALARM_STATUS,
  DEVICE_VALUES_API,
  DEVICE_VALUES_DEFAULT_COLORS,
  buildDeviceValuesParams,
  filterDeviceValuesByDeviceType,
  flattenDeviceValuesItem,
  isDefaultDeviceMapApi,
  isDeviceOnline,
  isDeviceValuesApi,
  matchesDeviceLayerTypeCode,
  normalizeDeviceValuesList,
  resolveDeviceValuesAlarm,
  resolveDeviceValuesIconColor,
  resolveDeviceValuesMapStatus,
  resolveDeviceValuesMonitorItemCode,
  resolveDeviceValuesStatusFilter,
  shouldUseDeviceValuesLayer,
  filterDeviceValuesByStatus,
  patchRealtimeDeviceLayerItem,
  patchRealtimeDeviceLayers,
  isRealtimeDeviceLayer,
} from '../src/CSMap/utils/deviceValues.js';

test('isDeviceValuesApi detects realtime device values endpoint', () => {
  assert.equal(isDeviceValuesApi(DEVICE_VALUES_API), true);
  assert.equal(isDeviceValuesApi('/cloud/device/deviceMap/list'), false);
});

test('shouldUseDeviceValuesLayer routes legacy deviceMap monitor layers to deviceValues', () => {
  assert.equal(
    shouldUseDeviceValuesLayer({
      code: 'FLOW_STATION',
      url: '/cloud/device/deviceMap/list',
    }),
    true,
  );
  assert.equal(
    shouldUseDeviceValuesLayer({
      code: 'WATER_QUALITY_DETECTOR',
    }),
    true,
  );
  assert.equal(
    shouldUseDeviceValuesLayer({
      code: 'MANOMETER',
      url: DEVICE_VALUES_API,
    }),
    true,
  );
  assert.equal(
    shouldUseDeviceValuesLayer({
      code: 'OTHER_DEVICE',
      url: '/cloud/device/deviceMap/list',
    }),
    false,
  );
  assert.equal(isDefaultDeviceMapApi(undefined), true);
});

test('buildDeviceValuesParams strips deviceMap status params and resolves monitorItemCode', () => {
  assert.deepEqual(
    buildDeviceValuesParams('FLOW_STATION', {
      tenantId: 'tenant-1',
      coordinateType: 'wgs84',
      status: '1',
    }),
    {
      tenantId: 'tenant-1',
      monitorItemCode: 'w_flow_now',
    },
  );
  assert.deepEqual(
    buildDeviceValuesParams('WATER_QUALITY_DETECTOR', {
      tenantId: 'tenant-1',
      status: '2',
    }),
    {
      tenantId: 'tenant-1',
    },
  );
  assert.equal(resolveDeviceValuesMonitorItemCode('MANOMETER', {}), 'w_pressure_out');
});

test('filterDeviceValuesByDeviceType keeps only matching device type rows', () => {
  const rows = [
    { deviceId: 'flow-1', deviceTypeCode: 'FLOW_STATION' },
    { deviceId: 'wq-1', deviceTypeCode: 'WATER_QUALITY_DETECTOR' },
  ];

  assert.deepEqual(
    filterDeviceValuesByDeviceType(rows, 'FLOW_STATION').map((item) => item.deviceId),
    ['flow-1'],
  );
  assert.equal(matchesDeviceLayerTypeCode(rows[0], 'FLOW_STATION'), true);
  assert.equal(matchesDeviceLayerTypeCode(rows[1], 'FLOW_STATION'), false);
});

test('flattenDeviceValuesItem maps installLocationDTO and alarm status', () => {
  const item = flattenDeviceValuesItem({
    deviceId: '1967413276903542787',
    deviceName: 'TGWME111428076949',
    facilityName: '供水管点0903014',
    realStatus: 'online',
    onAlarm: true,
    installLocationDTO: {
      shapeType: 'point',
      coordinateType: 'bd09',
      lngLats: '102.06467022148249,25.193299576527263',
    },
    factorValues: [
      { monitorItemCode: 'w_pressure_out', formatValue: '0.07', unit: 'MPa', onAlarm: true },
    ],
  });

  assert.equal(item.id, '1967413276903542787');
  assert.equal(item.name, '供水管点0903014');
  assert.equal(item.geometryInfo.coordType, 'bd09');
  assert.equal(item.onAlarm, true);
  assert.equal(item.status, DEVICE_VALUES_ALARM_STATUS);
});

test('resolveDeviceValuesIconColor uses realStatus', () => {
  assert.equal(
    resolveDeviceValuesIconColor({ realStatus: 'online' }, { onlineColor: '#3DFFD5' }),
    '#3DFFD5',
  );
  assert.equal(
    resolveDeviceValuesIconColor({ realStatus: 'offline' }, { offlineColor: '#fcfdff' }),
    '#fcfdff',
  );
  assert.equal(
    resolveDeviceValuesIconColor({ realStatus: 'online' }, {}),
    DEVICE_VALUES_DEFAULT_COLORS.online,
  );
  assert.equal(
    resolveDeviceValuesIconColor(
      { realStatus: 'online', onAlarm: true },
      { alarmColor: '#E90F0F' },
    ),
    '#E90F0F',
  );
  assert.equal(
    resolveDeviceValuesIconColor(
      { realStatus: 'online', factorValues: [{ onAlarm: true }] },
      {},
    ),
    DEVICE_VALUES_DEFAULT_COLORS.alarm,
  );
  assert.equal(
    resolveDeviceValuesIconColor(
      { realStatus: 'offline', onAlarm: true },
      { offlineColor: '#fcfdff' },
    ),
    '#fcfdff',
  );
});

test('resolveDeviceValuesAlarm reads factorValues[0].onAlarm', () => {
  assert.equal(
    resolveDeviceValuesAlarm({
      realStatus: 'online',
      factorValues: [{ onAlarm: true }],
    }),
    true,
  );
  assert.equal(
    resolveDeviceValuesAlarm({
      realStatus: 'offline',
      factorValues: [{ onAlarm: false }],
    }),
    false,
  );
  assert.equal(resolveDeviceValuesMapStatus({ factorValues: [{ onAlarm: true }] }), 2);
  assert.equal(resolveDeviceValuesMapStatus({ factorValues: [{ onAlarm: false }] }), undefined);
  assert.equal(isDeviceOnline('online'), true);
  assert.equal(isDeviceOnline('offline'), false);
});

test('resolveDeviceValuesStatusFilter splits legacy online/offline/alarm layers', () => {
  assert.equal(resolveDeviceValuesStatusFilter('YLJ_LX', '压力监测点(离线)'), 'offline');
  assert.equal(resolveDeviceValuesStatusFilter('YLJ_ZC', '压力监测点(正常)'), 'online');
  assert.equal(resolveDeviceValuesStatusFilter('YLJ_BJ', '压力监测点(报警)'), 'alarm');
  assert.equal(resolveDeviceValuesStatusFilter('YLJ', '压力监测点'), null);
});

test('filterDeviceValuesByStatus keeps disjoint online/offline/alarm sets', () => {
  const rows = [
    { deviceId: 'd-online', realStatus: 'online' },
    { deviceId: 'd-offline', realStatus: 'offline' },
    { deviceId: 'd-alarm', realStatus: 'online', onAlarm: true },
  ];

  assert.deepEqual(
    filterDeviceValuesByStatus(rows, 'online').map((item) => item.deviceId),
    ['d-online'],
  );
  assert.deepEqual(
    filterDeviceValuesByStatus(rows, 'offline').map((item) => item.deviceId),
    ['d-offline'],
  );
  assert.deepEqual(
    filterDeviceValuesByStatus(rows, 'alarm').map((item) => item.deviceId),
    ['d-alarm'],
  );
});

test('normalizeDeviceValuesList filters by monitorItemCode and drops items without geometry', () => {
  const res = normalizeDeviceValuesList(
    {
      result: 0,
      data: [
        {
          deviceId: 'd-1',
          facilityName: '供水管点0903011',
          realStatus: 'online',
          installLocationDTO: {
            shapeType: 'point',
            coordinateType: 'bd09',
            lngLats: '102.0624296563879,25.157318991556732',
          },
          factorValues: [
            { monitorItemCode: 'w_pressure_out', formatValue: '0.03', unit: 'MPa' },
          ],
        },
        {
          deviceId: 'd-2',
          facilityName: '无坐标',
          realStatus: 'offline',
          factorValues: [
            { monitorItemCode: 'w_pressure_out', formatValue: '0.28', unit: 'MPa' },
          ],
        },
      ],
    },
    undefined,
    'w_pressure_out',
  );

  assert.equal(res.data.length, 1);
  assert.equal(res.data[0].deviceId, 'd-1');
  assert.equal(res.data[0].realStatus, 'online');
});

test('normalizeDeviceValuesList accepts w_pressure factors when monitorItemCode is w_pressure_out', () => {
  const res = normalizeDeviceValuesList(
    {
      result: 0,
      data: [
        {
          deviceId: 'd-pressure',
          facilityName: 'P2',
          realStatus: 'offline',
          installLocationDTO: {
            shapeType: 'point',
            coordinateType: 'bd09',
            lngLats: '102.08476389455785,25.14723557047901',
          },
          factorValues: [
            { monitorItemCode: 'w_pressure', opcCode: 'w_pressure', formatValue: '0.22', unit: 'MPa' },
          ],
        },
      ],
    },
    undefined,
    'w_pressure_out',
  );

  assert.equal(res.data.length, 1);
  assert.equal(res.data[0].deviceId, 'd-pressure');
});

test('normalizeDeviceValuesList accepts w_flow_now aliases for flow stations', () => {
  const res = normalizeDeviceValuesList(
    {
      result: 0,
      data: [
        {
          deviceId: 'd-flow',
          facilityName: 'F1',
          realStatus: 'online',
          installLocationDTO: {
            shapeType: 'point',
            coordinateType: 'wgs84',
            lngLats: '102.08,25.15',
          },
          factorValues: [
            { monitorItemCode: 'w_wv_out_now', formatValue: '12.5', unit: 'm³/h' },
          ],
        },
      ],
    },
    undefined,
    'w_flow_now',
  );

  assert.equal(res.data.length, 1);
  assert.equal(res.data[0].factorValues[0].monitorItemCode, 'w_wv_out_now');
});

test('patchRealtimeDeviceLayerItem upgrades legacy flow and water quality layers', () => {
  assert.equal(
    isRealtimeDeviceLayer({
      type: 'FacilityLayer',
      code: 'FLOW_STATION',
    }),
    false,
  );

  const flowLayer = patchRealtimeDeviceLayerItem({
    type: 'DeviceLayer',
    code: 'FLOW_STATION',
    id: 'LLJ_LX',
    name: '流量监测点(离线)',
    params: {
      coordinateType: 'wgs84',
      status: '3',
    },
  });

  assert.equal(flowLayer.url, DEVICE_VALUES_API);
  assert.deepEqual(flowLayer.params, {
    monitorItemCode: 'w_flow_now',
  });

  const waterLayer = patchRealtimeDeviceLayerItem({
    type: 'DeviceLayer',
    code: 'WATER_QUALITY_DETECTOR',
    id: 'SZZ_ZC',
    name: '水质监测点(正常)',
    params: {
      coordinateType: 'wgs84',
      status: '1',
    },
  });

  assert.equal(waterLayer.url, DEVICE_VALUES_API);
  assert.deepEqual(waterLayer.params, {});

  const pressureLayer = patchRealtimeDeviceLayerItem({
    type: 'DeviceLayer',
    code: 'MANOMETER',
    id: 'YLJ_ZC',
    url: DEVICE_VALUES_API,
    params: {
      monitorItemCode: 'w_pressure_out',
    },
  });

  assert.equal(pressureLayer.url, DEVICE_VALUES_API);
  assert.deepEqual(pressureLayer.params, {
    monitorItemCode: 'w_pressure_out',
  });
});

test('patchRealtimeDeviceLayers walks nested config trees', () => {
  const patched = patchRealtimeDeviceLayers([
    {
      name: '分组',
      children: [
        {
          type: 'DeviceLayer',
          code: 'FLOW_STATION',
          id: 'LLJ_ZC',
          params: { status: '1' },
        },
      ],
    },
    {
      type: 'FacilityLayer',
      code: 'gs_pump_station',
      id: 'GSBZ',
    },
  ]);

  assert.equal(patched[0].children[0].url, DEVICE_VALUES_API);
  assert.equal(patched[0].children[0].params.monitorItemCode, 'w_flow_now');
  assert.equal(patched[1].url, undefined);
});

test('normalizeDeviceValuesList keeps water quality w_wq factors when monitorItemCode is absent', () => {
  const res = normalizeDeviceValuesList(
    {
      result: 0,
      data: [
        {
          deviceId: 'd-wq',
          facilityName: 'WQ1',
          realStatus: 'online',
          installLocationDTO: {
            shapeType: 'point',
            coordinateType: 'wgs84',
            lngLats: '102.08,25.15',
          },
          factorValues: [
            { monitorItemCode: 'w_wq_ph', formatValue: '7.2', unit: '' },
            { monitorItemCode: 'other', formatValue: '1', unit: '' },
          ],
        },
      ],
    },
    undefined,
    undefined,
    'WATER_QUALITY_DETECTOR',
  );

  assert.equal(res.data.length, 1);
  assert.equal(res.data[0].factorValues.length, 1);
  assert.equal(res.data[0].factorValues[0].monitorItemCode, 'w_wq_ph');
});