import {
  DEVICE_VALUES_DEFAULT_COLORS,
  isDeviceOnline,
  resolveDeviceValuesAlarm,
} from './deviceValues';

export const FACILITY_DEFAULT_COLORS = {
  normal: '#119FFB',
  offline: DEVICE_VALUES_DEFAULT_COLORS.offline,
  alarm: DEVICE_VALUES_DEFAULT_COLORS.alarm,
};

/** 与 cs-map Popup.judgeAbnormal 一致：1/2/4 视为异常/报警 */
export function isFacilityAlarmStatus(status) {
  if (status == null || status === '') {
    return false;
  }

  return [1, 2, 4].includes(Number(status));
}

export function resolveFacilityIconColor(properties = {}, styleOption = {}) {
  const alarmColor = styleOption.alarmColor || FACILITY_DEFAULT_COLORS.alarm;
  const offlineColor = styleOption.offlineColor || FACILITY_DEFAULT_COLORS.offline;
  const normalColor =
    styleOption.onlineColor ||
    styleOption.color ||
    FACILITY_DEFAULT_COLORS.normal;

  const online = properties.realStatus == null
    ? true
    : isDeviceOnline(properties.realStatus);

  if (online && (resolveDeviceValuesAlarm(properties) || isFacilityAlarmStatus(properties.status))) {
    return alarmColor;
  }

  if (!online) {
    return offlineColor;
  }

  return normalColor;
}
