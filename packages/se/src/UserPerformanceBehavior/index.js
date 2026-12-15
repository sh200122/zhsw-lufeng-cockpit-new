import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import { BarChart, MarketingContainer, MyEmpty } from '@vtx/co';
import { DateRangePicker } from '@vtx/ui';
import {
  fetchUserPerformanceBehaviorPaymentRecords,
  fetchUserPerformanceBehaviorTrend,
  fetchUserPerformanceBehaviorWaterUsageRecords,
} from '../service/service';
import {
  buildUserPerformanceBehaviorEmptyModel,
  buildUserPerformanceBehaviorRemoteModel,
  buildUserPerformanceBehaviorRequestParams,
  buildUserPerformanceBehaviorSummaryRequestParams,
  getDefaultUserPerformanceBehaviorRangeValue,
  getUserPerformanceBehaviorModel,
  normalizeUserPerformanceBehaviorRangeValue,
} from './logic';
import './index.less';

const prefix = 'se-user-performance-behavior';
const PLACEHOLDER = '-';

function hasUserPerformanceBehaviorData(model) {
  const statusText = model?.summary?.status?.text;
  const summaryItems = Array.isArray(model?.summary?.items)
    ? model.summary.items
    : [];

  return (
    (statusText && statusText !== PLACEHOLDER) ||
    summaryItems.some((item) => item?.value && item.value !== PLACEHOLDER)
  );
}

function SummaryCell({ item }) {
  const valueTitle = typeof item?.value === 'string' ? item.value : undefined;

  return (
    <div
      className={classNames(`${prefix}-summary-cell`, {
        [`${prefix}-summary-cell-latest-update`]: item.key === 'latestUpdateTime',
      })}
    >
      <span className={`${prefix}-summary-label`}>{item.label}</span>
      <span className={`${prefix}-summary-colon`}>：</span>
      <span className={`${prefix}-summary-value`} title={valueTitle}>{item.value}</span>
    </div>
  );
}

function StatusCell({ status }) {
  const statusTitle = typeof status?.text === 'string' ? status.text : undefined;

  return (
    <div className={`${prefix}-summary-cell`}>
      <span className={`${prefix}-summary-label`}>{status.label}</span>
      <span className={`${prefix}-summary-colon`}>：</span>
      <span className={`${prefix}-status`}>
        <span
          className={`${prefix}-status-dot`}
          style={{ backgroundColor: status.color }}
        />
        <span className={`${prefix}-summary-value`} title={statusTitle}>{status.text}</span>
      </span>
    </div>
  );
}

export default function UserPerformanceBehavior(props) {
  const {
    className,
    style,
    model,
    rangeValue,
    userId,
    waterUserCode,
    requestDisabled = false,
    onRangeChange,
    ...otherProps
  } = props;
  const defaultRangeValue = useMemo(
    () => normalizeUserPerformanceBehaviorRangeValue(
      rangeValue ?? model?.rangeValue ?? getDefaultUserPerformanceBehaviorRangeValue(),
    ),
    [model?.rangeValue, rangeValue],
  );
  const [innerRangeValue, setInnerRangeValue] = useState(defaultRangeValue);
  const [loaded, setLoaded] = useState(false);
  const [remoteModel, setRemoteModel] = useState(null);
  const resolvedUserId =
    waterUserCode ?? userId ?? USER_PROFILE_BASIC_INFOR_USER_IDS?.[0];

  useEffect(() => {
    if (rangeValue !== undefined) {
      return;
    }

    setInnerRangeValue(defaultRangeValue);
  }, [defaultRangeValue, rangeValue]);

  const mergedRangeValue = rangeValue !== undefined
    ? normalizeUserPerformanceBehaviorRangeValue(rangeValue)
    : innerRangeValue;
  const [rangeStart, rangeEnd] = mergedRangeValue;

  useEffect(() => {
    if (requestDisabled || !resolvedUserId) {
      setRemoteModel(null);
      setLoaded(false);
      return undefined;
    }

    let cancelled = false;
    const requestParams = buildUserPerformanceBehaviorRequestParams(mergedRangeValue, resolvedUserId);
    const summaryRequestParams = buildUserPerformanceBehaviorSummaryRequestParams(resolvedUserId);

    setRemoteModel(buildUserPerformanceBehaviorEmptyModel(mergedRangeValue));
    setLoaded(false);

    Promise.all([
      fetchUserPerformanceBehaviorTrend(requestParams).catch(() => []),
      fetchUserPerformanceBehaviorWaterUsageRecords(summaryRequestParams).catch(() => []),
      fetchUserPerformanceBehaviorPaymentRecords(summaryRequestParams).catch(() => []),
    ]).then(([statisticsList, waterUsageRecords, summaryPaymentRecords]) => {
      if (cancelled) {
        return;
      }

      setRemoteModel(
        buildUserPerformanceBehaviorRemoteModel({
          rangeValue: mergedRangeValue,
          statisticsList,
          waterUsageRecords,
          summaryPaymentRecords,
          }),
        );
        setLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [rangeEnd, rangeStart, requestDisabled, resolvedUserId]);

  const resolvedModel = useMemo(() => {
    if (resolvedUserId) {
      return getUserPerformanceBehaviorModel(
        remoteModel || buildUserPerformanceBehaviorEmptyModel(mergedRangeValue),
      );
    }

    return getUserPerformanceBehaviorModel(model);
  }, [mergedRangeValue, model, remoteModel, resolvedUserId]);

  const summaryItems = resolvedModel.summary.items;
  const barChartData = useMemo(
    () => (Array.isArray(resolvedModel.chart.data)
      ? resolvedModel.chart.data.map((item) => ({
        name: item?.name ?? '',
        value: item?.values?.[0] ?? item?.value ?? 0,
      }))
      : []),
    [resolvedModel.chart.data],
  );
  const showEmpty =
    Boolean(resolvedUserId) &&
    loaded &&
    !hasUserPerformanceBehaviorData(resolvedModel);

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <MarketingContainer
        title={resolvedModel.title}
        width={456}
        height={305}
        className={`${prefix}-card`}
        titleClassName={`${prefix}-title`}
        bodyClassName={`${prefix}-card-body`}
        extra={(
          <DateRangePicker
            picker="month"
            format="YYYY-MM"
            value={mergedRangeValue}
            width={170}
            onChange={(nextDates, nextDayjsValues, dateStrings) => {
              const nextRangeValue =
                Array.isArray(nextDayjsValues) &&
                nextDayjsValues[0] &&
                nextDayjsValues[1]
                  ? normalizeUserPerformanceBehaviorRangeValue(nextDayjsValues)
                  : getDefaultUserPerformanceBehaviorRangeValue();

              if (rangeValue === undefined) {
                setInnerRangeValue(nextRangeValue);
              }

              onRangeChange?.(nextDates, nextDayjsValues, dateStrings);
            }}
          />
        )}
      >

        {showEmpty ? (
          <div className={`${prefix}-empty-wrap`}>
            <MyEmpty
              type="charts"
              text="暂无趋势数据"
              className={`${prefix}-empty`}
            />
          </div>
        ) : (
          <>
            <div className={`${prefix}-summary-panel`}>
              <div className={`${prefix}-summary-grid`}>
                <StatusCell status={resolvedModel.summary.status} />
                {summaryItems.map((item) => (
                  <SummaryCell key={item.key || item.label} item={item} />
                ))}
              </div>
            </div>

            <div className={`${prefix}-chart-wrap`}>
              <BarChart
                data={barChartData}
                legend={['水费']}
                yAxisName={resolvedModel.chart.yAxisName}
                unit={resolvedModel.chart.unit}
                color={[resolvedModel.chart.series?.[0]?.color]}
                yAxisMax={resolvedModel.chart.yAxisMax}
                yAxisMin={resolvedModel.chart.yAxisMin}
                splitNumber={4}
                showLegend={false}
                barWidth={10}
                gridLeft={0}
                gridRight={0}
                gridTop={8}
                gridBottom={10}
                className={`${prefix}-chart`}
              />
            </div>
          </>
        )}
      </MarketingContainer>
    </div>
  );
}
