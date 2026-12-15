import test from 'node:test';
import assert from 'node:assert/strict';

import {
  ALARM_STATUS_ITEMS,
  buildAlarmRecordQueryParams,
  buildDispatchOrderQuery,
  normalizeAlarmRows,
  resolveAlarmTheme,
} from '../src/AlarmRecordPanel/logic.js';

test('alarm status items keep figma order', () => {
  assert.deepEqual(
    ALARM_STATUS_ITEMS.map((item) => item.label),
    ['待处理', '已派单', '已解除'],
  );
});

test('resolveAlarmTheme maps status combinations to figma colors', () => {
  assert.equal(
    resolveAlarmTheme({
      alarmHandleStatus: 'UNCONFIRMED',
      alarmStatus: 'OCCURRING',
    }),
    'red',
  );

  assert.equal(
    resolveAlarmTheme({
      alarmHandleStatus: 'DISPATCHED',
      alarmStatus: 'OCCURRING',
    }),
    'yellow',
  );

  assert.equal(
    resolveAlarmTheme({
      alarmStatus: 'OVER',
    }),
    'blue',
  );
});

test('normalizeAlarmRows builds pending item actions', () => {
  const result = normalizeAlarmRows(
    [
      {
        id: 1,
        monitorTypeName: '因子',
        facilityName: '所属监测点',
        alarmStartTime: '2026-06-10 16:52:52',
        alarmName: 'xxxx报警',
      },
    ],
    'pending',
  );

  assert.equal(result[0].typeLabel, '因子报警');
  assert.equal(result[0].monitorPoint, '所属监测点');
  assert.equal(result[0].message, '2026-06-10 16:52:52 所属监测点发生xxxx报警');
  assert.deepEqual(result[0].actions, [
    { key: 'dispatch', label: '派单' },
    { key: 'resolve', label: '解除', confirm: '确认解除报警吗？' },
  ]);
});

test('normalizeAlarmRows builds dispatched item actions', () => {
  const result = normalizeAlarmRows(
    [{ facilityName: '青羊山水厂', alarmStartTime: '2026-06-10 16:52:52', alarmName: 'xxxx报警' }],
    'dispatched',
  );

  assert.deepEqual(result[0].actions, [{ key: 'resolve', label: '解除', confirm: '确认解除报警吗？' }]);
});

test('monitorTypeName removes （水） before appending 报警', () => {
  const result = normalizeAlarmRows(
    [{ monitorTypeName: '因子（水）' }],
    'pending',
  );

  assert.equal(result[0].typeLabel, '因子报警');
});

test('buildAlarmRecordQueryParams uses fixed facilitySubTypes and pending status', () => {
  const result = buildAlarmRecordQueryParams({ page: 1, size: 10, status: 'pending' });

  assert.deepEqual(result, {
    query: {
      page: 1,
      size: 10,
    },
    body: {
      facilitySubTypes: [
        'water_supply_point',
        'water_supply_plant',
        'gs_pump_station',
      ],
      alarmTypes: ['FACTOR'],
      alarmStatuses: ['OCCURRING'],
      alarmHandleStatuses: ['UNCONFIRMED'],
    },
  });
});

test('buildAlarmRecordQueryParams maps dispatched and resolved status filters', () => {
  assert.deepEqual(buildAlarmRecordQueryParams({ status: 'dispatched' }), {
    query: {
      page: 0,
      size: 10,
    },
    body: {
      facilitySubTypes: [
        'water_supply_point',
        'water_supply_plant',
        'gs_pump_station',
      ],
      alarmTypes: ['FACTOR'],
      alarmStatuses: ['OCCURRING'],
      alarmHandleStatuses: ['DISPATCHED'],
    },
  });

  assert.deepEqual(buildAlarmRecordQueryParams({ status: 'resolved' }), {
    query: {
      page: 0,
      size: 10,
    },
    body: {
      facilitySubTypes: [
        'water_supply_point',
        'water_supply_plant',
        'gs_pump_station',
      ],
      alarmTypes: ['FACTOR'],
      alarmStatuses: ['OVER'],
    },
  });
});

test('buildDispatchOrderQuery maps alarm row to workbench iframe params', () => {
  const result = buildDispatchOrderQuery({
    monitorItemName: '设备离线',
    alarmStartTime: '2026-07-02 17:38:41',
    divisionId: '1970297865142546433',
    divisionName: '金山镇',
    deviceDetail: {
      id: '1960952189505531906',
      name: '青羊山水厂设备',
      installLocation: {
        lngLats: '102.09124,25.130911',
        coordinateType: 'wgs84',
      },
    },
  });

  assert.deepEqual(result, {
    processDefinitionKey: 'water_case_process',
    eventAndComponentManageId: '设备离线',
    caseObjectList: '1960952189505531906;青羊山水厂设备',
    coordtype: 'wgs84',
    lngLats: '102.09124,25.130911',
    divisionId: '1970297865142546433',
    divisionName: '金山镇',
    reportTime: '2026-07-02 17:38:41',
    caseSource: 'jcyj',
    caseSourceStr: '监测预警',
  });
});
