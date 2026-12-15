export const PLACEHOLDER = '-';

function toDisplayNumber(value) {
  if (value === null || value === undefined || value === '') {
    return PLACEHOLDER;
  }

  const num = Number(value);
  return Number.isFinite(num) ? num : PLACEHOLDER;
}

export function buildPressurePointOverviewData(data = {}) {
  return {
    leftItems: [
      {
        key: 'target',
        label: '压力达标',
        value: toDisplayNumber(data?.pressureStandardNum),
        unit: '个',
        theme: 'blue',
        icon: 'yldb',
      },
      {
        key: 'offline',
        label: '设备离线',
        value: toDisplayNumber(data?.offlineNum),
        unit: '个',
        theme: 'gray',
        icon: 'sblx',
      },
    ],
    rightItems: [
      {
        key: 'fluctuation',
        label: '压力波动',
        value: toDisplayNumber(data?.pressureChangeNum),
        unit: '个',
        theme: 'orange',
        icon: 'ylbd',
      },
      {
        key: 'alarm',
        label: '压力报警',
        value: toDisplayNumber(data?.pressureAlarmNum),
        unit: '个',
        theme: 'red',
        icon: 'ylbj',
      },
    ],
    totalFacilityNum: toDisplayNumber(data?.totalFacilityNum),
  };
}
