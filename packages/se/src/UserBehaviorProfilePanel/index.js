import React, { useEffect, useMemo, useState } from 'react';
import { PieChart } from '@vtx/co';
import {
  buildComplaintBehaviorPanelData,
  buildComplaintBehaviorPanelDataFromStats,
  resolveUserBehaviorProfilePanelData,
  USER_BEHAVIOR_PROFILE_PANEL_TITLE,
  USER_BEHAVIOR_PROFILE_PANEL_USER_CODE,
} from './logic';
import { fetchUserBehaviorProfilePanelStats } from '../service/service';
import './index.less';

const prefix = 'se-user-behavior-profile-panel';

function SummaryItem({ item }) {
  return (
    <div className={`${prefix}-summary-item`}>
      <span className={`${prefix}-summary-label`}>{item.label}</span>
      <span className={`${prefix}-summary-colon`}>：</span>
      <span className={`${prefix}-summary-value`}>{item.value}</span>
    </div>
  );
}

function RankItem({ item }) {
  return (
    <div className={`${prefix}-rank-item`}>
      <span
        className={`${prefix}-rank-dot`}
        style={{ borderColor: item.color }}
      />
      <span className={`${prefix}-rank-name`}>{item.label}</span>
      <div className={`${prefix}-rank-value`}>
        <span className={`${prefix}-rank-count`}>{item.count}</span>
        <span className={`${prefix}-rank-unit`}>次</span>
      </div>
      <span
        className={`${prefix}-rank-percent`}
        style={{ color: item.color }}
      >
        {item.percent}
      </span>
    </div>
  );
}

export default function UserBehaviorProfilePanel(props = {}) {
  const {
    className = '',
    title = USER_BEHAVIOR_PROFILE_PANEL_TITLE,
    data,
    userCode = USER_BEHAVIOR_PROFILE_PANEL_USER_CODE,
  } = props;

  const [remoteData, setRemoteData] = useState(() => buildComplaintBehaviorPanelData());

  useEffect(() => {
    if (data) {
      return undefined;
    }

    let cancelled = false;

    async function loadData() {
      try {
        const stats = await fetchUserBehaviorProfilePanelStats(userCode);
        if (cancelled || !stats) {
          return;
        }
        setRemoteData(buildComplaintBehaviorPanelDataFromStats(stats));
      } catch (_error) {
        if (!cancelled) {
          setRemoteData(buildComplaintBehaviorPanelData());
        }
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [data, userCode]);

  const resolvedData = useMemo(
    () => resolveUserBehaviorProfilePanelData(data || remoteData),
    [data, remoteData],
  );

  const chartData = useMemo(
    () =>
      resolvedData.rankItems.map((item) => ({
        key: item.key,
        name: item.label,
        value: Number(item.count || 0),
        color: item.color,
      })),
    [resolvedData.rankItems],
  );

  return (
    <div className={`${prefix}${className ? ` ${className}` : ''}`}>
      <div className={`${prefix}-header`}>
        <div className={`${prefix}-title`}>{title}</div>
      </div>

      <div className={`${prefix}-body`}>
        <div className={`${prefix}-summary`}>
          {resolvedData.summary.items.map((item) => (
            <SummaryItem key={item.key} item={item} />
          ))}
        </div>

        <div className={`${prefix}-chart-wrap`}>
          <PieChart
            data={chartData}
            total={resolvedData.summary.total}
            totalLabel=""
            unit=""
            gap={0}
            chartSize={158}
            legendWidth={0}
            className={`${prefix}-pie-chart`}
          />
          <div className={`${prefix}-chart-center`}>
            <span className={`${prefix}-chart-total`}>
              {resolvedData.summary.total}
            </span>
            <span className={`${prefix}-chart-total-label`}>
              {resolvedData.summary.totalLabel}
            </span>
          </div>
        </div>

        <div className={`${prefix}-rank-list`}>
          {resolvedData.rankItems.map((item) => (
            <RankItem key={item.key} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
