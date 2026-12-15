export const USER_BEHAVIOR_PROFILE_PANEL_TITLE = '客诉行为';
export const USER_BEHAVIOR_PROFILE_PANEL_USER_CODE = '30406043843';

const TYPE_THEME_MAP = {
  水费争议: '#099ffa',
  停水: '#0de66e',
  服务态度: '#e5922a',
  水质问题: '#f6b428',
  服务时间: '#8991ff',
};

const FALLBACK_COLORS = ['#099ffa', '#0de66e', '#e5922a', '#f6b428', '#8991ff'];

const DEFAULT_COMPLAINT_BEHAVIOR_DATA = {
  summary: {
    total: '240',
    totalLabel: '总数(个)',
    items: [
      { key: 'complaintCount', label: '投诉次数', value: '5' },
      { key: 'unfinishedCount', label: '未办结次数', value: '2' },
    ],
  },
  rankItems: [
    { key: 'waterFeeDispute', label: '水费争议', count: '30', percent: '20.1%', color: '#099ffa' },
    { key: 'waterCut', label: '停水', count: '30', percent: '20.1%', color: '#0de66e' },
    { key: 'serviceAttitude', label: '服务态度', count: '30', percent: '20.1%', color: '#e5922a' },
    { key: 'waterQuality', label: '水质问题', count: '30', percent: '20.1%', color: '#f6b428' },
    { key: 'serviceTime', label: '服务时间', count: '30', percent: '20.1%', color: '#8991ff' },
  ],
};

function toNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

function formatPercent(count, total) {
  if (!total) {
    return '0.0%';
  }

  return `${((count / total) * 100).toFixed(1)}%`;
}

export function buildComplaintBehaviorPanelData() {
  return DEFAULT_COMPLAINT_BEHAVIOR_DATA;
}

export function buildComplaintBehaviorPanelDataFromStats(stats) {
  if (!stats || typeof stats !== 'object') {
    return buildComplaintBehaviorPanelData();
  }

  const complaintCount = toNumber(stats.complaintCount);
  const unfinishedCount = toNumber(stats.unfinishedCount);
  const typeStats = Array.isArray(stats.typeStats) ? stats.typeStats : [];
  const rankItems = typeStats
    .filter((item) => item?.callReflectType)
    .map((item, index) => {
      const label = item.callReflectType;
      const count = toNumber(item.count);

      return {
        key: `type-${index}`,
        label,
        count: String(count),
        percent: formatPercent(count, complaintCount),
        color: TYPE_THEME_MAP[label] || FALLBACK_COLORS[index % FALLBACK_COLORS.length],
      };
    });

  return {
    summary: {
      total: String(complaintCount),
      totalLabel: '总数(个)',
      items: [
        {
          key: 'complaintCount',
          label: '投诉次数',
          value: String(complaintCount),
        },
        {
          key: 'unfinishedCount',
          label: '未办结次数',
          value: String(unfinishedCount),
        },
      ],
    },
    rankItems,
  };
}

export function resolveUserBehaviorProfilePanelData(data) {
  if (data?.complaintBehavior) {
    return data.complaintBehavior;
  }

  if (data?.summary && data?.rankItems) {
    return data;
  }

  return buildComplaintBehaviorPanelData();
}
