import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import { getVtxToken } from '@vtx/utils';
import { BarChart, MarketingContainer, MoreBarChart, MyEmpty } from '@vtx/co';
import { AlarmStatusTabs, DateRangePicker } from '@vtx/ui';
import {
  fetchPartitionIdByUserCode,
  fetchPartitionSetting,
  fetchUserWaterFeature,
} from '../service/service';
import {
  buildUserWaterFeatureEmptyModel,
  buildUserWaterFeatureRemoteModel,
  buildUserWaterFeatureRequestParams,
  getDefaultUserWaterFeatureRangeValue,
  getUserWaterFeatureModel,
  normalizeUserWaterFeatureRangeValue,
  USER_WATER_FEATURE_DEFAULT_MODE,
} from './logic';
import './index.less';

const prefix = 'se-user-water-feature';
const PLACEHOLDER = '-';

function hasUserWaterFeatureData(modeData) {
  const statusText = modeData?.summary?.status?.text;
  const summaryItems = Array.isArray(modeData?.summary?.items)
    ? modeData.summary.items
    : [];

  return (
    (statusText && statusText !== PLACEHOLDER) ||
    summaryItems.some((item) => item?.value && item.value !== PLACEHOLDER)
  );
}

function SummaryCell({ item }) {
  return (
    <div className={`${prefix}-summary-cell`}>
      <span className={`${prefix}-summary-label`}>{item.label}</span>
      <span className={`${prefix}-summary-colon`}>：</span>
      <span className={`${prefix}-summary-value`}>{item.value}</span>
    </div>
  );
}

function StatusCell({ status }) {
  return (
    <div className={`${prefix}-summary-cell`}>
      <span className={`${prefix}-summary-label`}>{status.label}</span>
      <span className={`${prefix}-summary-colon`}>：</span>
      <span className={`${prefix}-status`}>
        <span
          className={`${prefix}-status-dot`}
          style={{ backgroundColor: status.color }}
        />
        <span className={`${prefix}-summary-value`}>{status.text}</span>
      </span>
    </div>
  );
}

function ChartLegend({ items = [], unit = '' }) {
  return (
    <div className={`${prefix}-chart-header`}>
      <span className={`${prefix}-chart-unit`}>{unit}</span>
      <div className={`${prefix}-chart-legend`}>
        {items.map((item) => (
          <div key={item.key} className={`${prefix}-chart-legend-item`}>
            <span
              className={classNames(`${prefix}-chart-legend-icon`, {
                [`${prefix}-chart-legend-icon-line`]: item.type === 'line',
              })}
              style={{
                color: item.color,
                backgroundColor: item.color,
              }}
            />
            <span className={`${prefix}-chart-legend-text`}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function UserWaterFeature(props) {
  const {
    className,
    style,
    model,
    activeMode,
    defaultActiveMode,
    rangeValue,
    userId,
    waterUserCode,
    requestDisabled = false,
    onModeChange,
    onRangeChange,
    ...otherProps
  } = props;
  const previewModel = useMemo(() => getUserWaterFeatureModel(model), [model]);
  const initialMode =
    defaultActiveMode ??
    model?.defaultActiveMode ??
    previewModel.defaultActiveMode ??
    USER_WATER_FEATURE_DEFAULT_MODE;
  const [innerMode, setInnerMode] = useState(initialMode);
  const [innerRangeValue, setInnerRangeValue] = useState(
    normalizeUserWaterFeatureRangeValue(
      rangeValue ?? model?.rangeValue ?? getDefaultUserWaterFeatureRangeValue(initialMode),
      initialMode,
    ),
  );
  const [loaded, setLoaded] = useState(false);
  const [remoteModel, setRemoteModel] = useState(null);
  const resolvedUserId =
    waterUserCode ?? userId ?? USER_PROFILE_BASIC_INFOR_USER_IDS?.[0];

  useEffect(() => {
    if (activeMode === undefined) {
      setInnerMode(
        defaultActiveMode ??
          model?.defaultActiveMode ??
          previewModel.defaultActiveMode,
      );
    }
  }, [activeMode, defaultActiveMode, model?.defaultActiveMode, previewModel.defaultActiveMode]);

  useEffect(() => {
    if (rangeValue === undefined) {
      setInnerRangeValue(
        normalizeUserWaterFeatureRangeValue(
          model?.rangeValue ?? getDefaultUserWaterFeatureRangeValue(initialMode),
          initialMode,
        ),
      );
    }
  }, [initialMode, model?.rangeValue, rangeValue]);

  const mergedMode = activeMode ?? innerMode;
  const mergedRangeValue =
    rangeValue !== undefined
      ? normalizeUserWaterFeatureRangeValue(rangeValue, mergedMode)
      : innerRangeValue;
  const [rangeStart, rangeEnd] = mergedRangeValue;

  useEffect(() => {
    if (rangeValue !== undefined || activeMode === undefined) {
      return;
    }

    setInnerRangeValue(getDefaultUserWaterFeatureRangeValue(mergedMode));
  }, [activeMode, mergedMode, rangeValue]);

  useEffect(() => {
    if (requestDisabled || !resolvedUserId) {
      setRemoteModel(null);
      setLoaded(false);
      return undefined;
    }

    let cancelled = false;
    const requestParams = buildUserWaterFeatureRequestParams({
      mode: mergedMode,
      rangeValue: mergedRangeValue,
      userId: resolvedUserId,
      tenantId: getVtxToken('tenantId'),
    });

    setRemoteModel(
      buildUserWaterFeatureEmptyModel({
        mode: mergedMode,
        rangeValue: mergedRangeValue,
      }),
    );
    setLoaded(false);

    const detailRequest = fetchUserWaterFeature(requestParams).catch(() => null);
    const thresholdRequest =
      mergedMode === 'night'
        ? fetchPartitionIdByUserCode(resolvedUserId)
            .catch(() => null)
            .then((partitionId) =>
              partitionId
                ? fetchPartitionSetting({
                    id: partitionId,
                  }).catch(() => null)
                : null,
            )
        : Promise.resolve(null);

    Promise.all([detailRequest, thresholdRequest]).then(([detail, partitionSetting]) => {
        if (cancelled) {
          return;
        }

        const nextDetail =
          mergedMode === 'night' && detail
            ? {
                ...detail,
                nightCumulativeFlowRateThreshold:
                  partitionSetting?.param?.nightCumulativeFlowRateThreshold ??
                  partitionSetting?.nightCumulativeFlowRateThreshold,
              }
            : detail;

        setRemoteModel(
          buildUserWaterFeatureRemoteModel({
            mode: mergedMode,
            rangeValue: mergedRangeValue,
            detail: nextDetail,
          }),
        );
        setLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [mergedMode, rangeEnd, rangeStart, requestDisabled, resolvedUserId]);

  const resolvedModel = useMemo(() => {
    if (resolvedUserId) {
      return getUserWaterFeatureModel(
        remoteModel ||
          buildUserWaterFeatureEmptyModel({
            mode: mergedMode,
            rangeValue: mergedRangeValue,
          }),
      );
    }

    return previewModel;
  }, [mergedMode, mergedRangeValue, previewModel, remoteModel, resolvedUserId]);

  const currentModeData =
    resolvedModel.modes[mergedMode] ??
    resolvedModel.modes[resolvedModel.defaultActiveMode] ??
    resolvedModel.modes[USER_WATER_FEATURE_DEFAULT_MODE];
  const summaryItems = currentModeData.summary.items;
  const showEmpty =
    Boolean(resolvedUserId) &&
    loaded &&
    !hasUserWaterFeatureData(currentModeData);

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
          <div className={`${prefix}-header-controls`}>
            <DateRangePicker
              picker="date"
              format="YYYY-MM-DD"
              value={mergedRangeValue}
              width={215}
              // className={`${prefix}-range`}
              onChange={(nextDates, nextDayjsValues, dateStrings) => {
                const nextRangeValue =
                  Array.isArray(nextDayjsValues) &&
                  nextDayjsValues[0] &&
                  nextDayjsValues[1]
                    ? normalizeUserWaterFeatureRangeValue(nextDayjsValues, mergedMode)
                    : getDefaultUserWaterFeatureRangeValue(mergedMode);

                if (rangeValue === undefined) {
                  setInnerRangeValue(nextRangeValue);
                }
                onRangeChange?.(nextDates, nextDayjsValues, dateStrings);
              }}
            />
            <AlarmStatusTabs
              items={resolvedModel.modeItems}
              value={mergedMode}
              onChange={(nextKey, item) => {
                if (activeMode === undefined) {
                  setInnerMode(nextKey);
                }
                if (rangeValue === undefined) {
                  setInnerRangeValue(getDefaultUserWaterFeatureRangeValue(nextKey));
                }
                onModeChange?.(nextKey, item);
              }}
              className={`${prefix}-tabs`}
            />
          </div>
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
              <div className={`${prefix}-summary-row`}>
                <StatusCell status={currentModeData.summary.status} />
                <SummaryCell item={summaryItems[0]} />
              </div>
              <div className={`${prefix}-summary-row`}>
                <SummaryCell item={summaryItems[1]} />
                <SummaryCell item={summaryItems[2]} />
              </div>
            </div>

            <div className={`${prefix}-chart-wrap`}>
              {currentModeData.chart.type === 'allDayBarChart' ? (
                <div className={`${prefix}-all-day-chart`}>
                  <ChartLegend
                    items={currentModeData.chart.legendItems}
                    unit={currentModeData.chart.yAxisName}
                  />
                  <BarChart
                    data={currentModeData.chart.data}
                    lines={currentModeData.chart.lines}
                    legend={['用水量', '日均用水量']}
                    unit={currentModeData.chart.unit}
                    yAxisMax={currentModeData.chart.yAxisMax}
                    yAxisMin={currentModeData.chart.yAxisMin}
                    splitNumber={4}
                    showLegend={false}
                    barWidth={8}
                    gridLeft={2}
                    gridRight={4}
                    gridTop={18}
                    gridBottom={12}
                    className={`${prefix}-bar-chart`}
                  />
                </div>
              ) : (
                <MoreBarChart
                  data={currentModeData.chart.data}
                  series={currentModeData.chart.series}
                  legend={currentModeData.chart.legend}
                  yAxisName={currentModeData.chart.yAxisName}
                  unit={currentModeData.chart.unit}
                  colors={currentModeData.chart.colors}
                  yAxisMax={currentModeData.chart.yAxisMax}
                  yAxisMin={currentModeData.chart.yAxisMin}
                  splitNumber={4}
                  showLegend={false}
                  barWidth={mergedMode === 'night' ? 6 : 8}
                  barGap={mergedMode === 'night' ? '10%' : '20%'}
                  barCategoryGap={mergedMode === 'night' ? '24%' : '32%'}
                  gridLeft={2}
                  gridRight={4}
                  gridTop={4}
                  gridBottom={12}
                  className={`${prefix}-chart`}
                  showLegend
                />
              )}
            </div>
          </>
        )}
      </MarketingContainer>
    </div>
  );
}
