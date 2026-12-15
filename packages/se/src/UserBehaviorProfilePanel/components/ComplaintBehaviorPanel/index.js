import React, { useMemo } from 'react';
import { InfoCard, PieChart } from '@vtx/co';
import './index.less';

const prefix = 'se-complaint-behavior-panel';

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
      <span className={`${prefix}-rank-count`}>{item.count}</span>
      <span className={`${prefix}-rank-unit`}>次</span>
      <span
        className={`${prefix}-rank-percent`}
        style={{ color: item.color }}
      >
        {item.percent}
      </span>
    </div>
  );
}

export default function ComplaintBehaviorPanel(props) {
  const { data } = props;

  const chartData = useMemo(
    () =>
      data.rankItems.map((item) => ({
        key: item.key,
        name: item.label,
        value: Number(item.count || 0),
        color: item.color,
      })),
    [data.rankItems],
  );

  return (
    <InfoCard className={prefix} bodyClassName={`${prefix}-body`}>
      <div className={`${prefix}-summary-card`}>
        <div className={`${prefix}-summary-list`}>
          {data.summary.items
            .filter((item) => item.key !== 'badReviewCount')
            .map((item) => (
            <SummaryItem key={item.key} item={item} />
          ))}
        </div>
      </div>

      <div className={`${prefix}-chart-section`}>
        <div className={`${prefix}-chart-wrap`}>
          <PieChart
            data={chartData}
            total={data.summary.total}
            totalLabel=""
            unit=""
            chartSize={180}
            legendWidth={0}
            className={`${prefix}-pie-chart`}
          />
          <div className={`${prefix}-chart-center`}>
            <span className={`${prefix}-chart-total`}>{data.summary.total}</span>
            <span className={`${prefix}-chart-total-label`}>
              {data.summary.totalLabel}
            </span>
          </div>
        </div>

        <div className={`${prefix}-rank-list`}>
          {data.rankItems.map((item) => (
            <RankItem key={item.key} item={item} />
          ))}
        </div>
      </div>
    </InfoCard>
  );
}
