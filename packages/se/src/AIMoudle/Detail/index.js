import React, { useMemo } from 'react';
import classNames from 'classnames';
import { MoreLineChart, MyEmpty } from '@vtx/co';
import PanelShell from '../components/PanelShell';
import PredictionCard from '../components/PredictionCard';
import InfoPanel from '../components/InfoPanel';
import FooterActions from '../components/FooterActions';
import {
  DEFAULT_DETAIL_CHART_COLORS,
  DEFAULT_DETAIL_CHART_LEGEND,
} from '../constants';
import './index.less';

const prefix = 'se-ai-moudle-detail';

function SummaryText(props) {
  const { parts = [], onLinkClick } = props;

  if (!parts.length) {
    return null;
  }

  return (
    <p className={`${prefix}-summary`}>
      {parts.map((part, index) => {
        if (part.type === 'link') {
          return (
            <button
              key={`${part.text}-${index}`}
              type="button"
              className={`${prefix}-summary-link`}
              onClick={() => onLinkClick?.(part, index)}
            >
              {part.text}
            </button>
          );
        }

        if (part.type === 'danger') {
          return (
            <span key={`${part.text}-${index}`} className={`${prefix}-summary-danger`}>
              {part.text}
            </span>
          );
        }

        return <span key={`${part.text}-${index}`}>{part.text}</span>;
      })}
    </p>
  );
}

export default function AIMoudleDetail(props) {
  const {
    card,
    infoRows = [],
    chartData = [],
    chartLegend = DEFAULT_DETAIL_CHART_LEGEND,
    chartColors = DEFAULT_DETAIL_CHART_COLORS,
    chartTitle = '',
    yAxisName = '',
    chartUnit = '',
    chartLoading = false,
    summaryParts = [],
    footerActions,
    className,
    onBack,
    onAnalyze,
    onSummaryLinkClick,
    ...otherProps
  } = props;

  const resolvedFooterActions = useMemo(
    () =>
      footerActions ?? [
        { key: 'back', label: '返回列表' },
        {
          key: 'analyze',
          label: '关阀分析',
          primary: true,
        },
      ],
    [footerActions],
  );

  const actions = useMemo(
    () =>
      resolvedFooterActions.map((item) => ({
        ...item,
        onClick:
          item.onClick ||
          (item.key === 'back'
            ? onBack
            : item.key === 'analyze'
              ? onAnalyze
              : undefined),
      })),
    [resolvedFooterActions, onAnalyze, onBack],
  );

  const hasChartData = Array.isArray(chartData) && chartData.some((series) => series?.length);

  return (
    <PanelShell
      className={classNames(prefix, className)}
      showRobot={false}
      footer={<FooterActions items={actions} />}
      {...otherProps}
    >
      <div className={`${prefix}-content`}>
        {card ? <PredictionCard {...card} className={`${prefix}-card`} /> : null}
        <InfoPanel rows={infoRows} className={`${prefix}-info`} />
        <div className={`${prefix}-chart`}>
          {chartTitle ? (
            <div className={`${prefix}-chart-title`}>{chartTitle}</div>
          ) : null}
          <div className={`${prefix}-chart-body`}>
            {chartLoading ? (
              <MyEmpty
                type="charts"
                text="图表加载中..."
                className={`${prefix}-chart-empty`}
              />
            ) : hasChartData ? (
              <MoreLineChart
                data={chartData}
                legend={chartLegend}
                color={chartColors}
                yAxisName={yAxisName}
                unit={chartUnit}
                showArea={false}
                smooth
                splitNumber={5}
                gridLeft={8}
                gridRight={8}
                gridTop={8}
                gridBottom={4}
                className={`${prefix}-chart-canvas`}
              />
            ) : (
              <MyEmpty
                type="charts"
                text="暂无趋势数据"
                className={`${prefix}-chart-empty`}
              />
            )}
          </div>
        </div>
        <div className={`${prefix}-summary-wrap`}>
          <SummaryText parts={summaryParts} onLinkClick={onSummaryLinkClick} />
        </div>
      </div>
    </PanelShell>
  );
}
