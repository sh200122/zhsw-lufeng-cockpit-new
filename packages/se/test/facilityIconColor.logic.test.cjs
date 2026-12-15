const test = require('node:test');
const assert = require('node:assert/strict');
const {
  FACILITY_DEFAULT_COLORS,
  isFacilityAlarmStatus,
  resolveFacilityIconColor,
} = require('../src/CSMap/utils/facilityIconColor.js');

test('isFacilityAlarmStatus matches cs-map popup abnormal statuses', () => {
  assert.equal(isFacilityAlarmStatus(1), true);
  assert.equal(isFacilityAlarmStatus(2), true);
  assert.equal(isFacilityAlarmStatus(4), true);
  assert.equal(isFacilityAlarmStatus(3), false);
  assert.equal(isFacilityAlarmStatus(undefined), false);
});

test('resolveFacilityIconColor uses onlineColor/alarmColor without fixed color', () => {
  const styleOption = {
    icon: 'GD_BZ',
    onlineColor: '#64FF9D',
    alarmColor: '#E90F0F',
  };

  assert.equal(
    resolveFacilityIconColor({ status: 3 }, styleOption),
    '#64FF9D',
  );
  assert.equal(
    resolveFacilityIconColor({ status: 2 }, styleOption),
    '#E90F0F',
  );
});

test('resolveFacilityIconColor falls back to visible defaults when color is omitted', () => {
  assert.equal(
    resolveFacilityIconColor({ status: 3 }, { icon: 'GD_BZ' }),
    FACILITY_DEFAULT_COLORS.normal,
  );
  assert.equal(
    resolveFacilityIconColor({ status: 2 }, { icon: 'GD_BZ' }),
    FACILITY_DEFAULT_COLORS.alarm,
  );
  assert.equal(
    resolveFacilityIconColor({ realStatus: 'offline' }, { icon: 'GD_BZ' }),
    FACILITY_DEFAULT_COLORS.offline,
  );
});
