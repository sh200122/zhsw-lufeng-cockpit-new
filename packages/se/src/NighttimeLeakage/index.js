import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import {
  FactorLeakage,
  MarketingContainer,
  MoreLineChart,
  MyEmpty,
  TongHuanInfo,
} from '@vtx/co';
import { Image } from '@vtx/ui';
import {
  fetchNightMinFlowSummary,
  fetchNightMinFlowTrend,
} from '../service/service';
import metricRowBgTop from './assets/metricRowBgTop.svg';
import metricRowBgBottom from './assets/metricRowBgBottom.svg';
import compareDown from './assets/compareDown.svg';
import compareUp from './assets/compareUp.svg';
import compareArrow from './assets/compareArrow.png';
import {
  buildNighttimeLeakageSummaryParams,
  buildNighttimeLeakageTrendParams,
  buildNighttimeLeakageViewModelFromApi,
  hasNighttimeLeakageApiData,
  hasNighttimeLeakageChartData,
  NIGHTTIME_LEAKAGE_EMPTY_TEXT,
  NIGHTTIME_LEAKAGE_LOADING_TEXT,
  normalizeNighttimeLeakageModel,
  toNighttimeLeakageLineChartData,
} from './logic';
import './index.less';

const prefix = 'se-nighttime-leakage';
const EMPTY_QUERY = {};
const INITIAL_FETCH_STATE = {
  loading: false,
  loaded: false,
  hasData: false,
  hasChartData: false,
};

function hasCompareValue(value) {
  return value != null && value !== '';
}

function MetricCard({ metric }) {
  return (
    <div className={`${prefix}-metric-card`}>
      <div className={`${prefix}-metric-bg-wrap`}>
        <Image
          src={metricRowBgTop}
          alt=""
          width={360}
          height={27}
          wrapperClassName={`${prefix}-metric-bg ${prefix}-metric-bg-bottom`}
        />
        <Image
          src={metricRowBgBottom}
          alt=""
          width={360}
          height={26}
          wrapperClassName={`${prefix}-metric-bg ${prefix}-metric-bg-top`}
        />
      </div>
      <div className={`${prefix}-metric-main`}>
        <FactorLeakage
          label={metric.label}
          value={metric.value}
          unit={metric.unit}
          theme={metric.theme}
          size="small"
          icon={metric.icon}
          className={`${prefix}-metric-factor`}
        />
      </div>
      <div className={`${prefix}-metric-compares`}>
        {metric.compares.map((item) =>
          hasCompareValue(item?.value) ? (
            <TongHuanInfo
              key={item.key || item.label}
              items={[item]}
              className={`${prefix}-compare`}
              dotGreenSrc={compareArrow}
              dotRedSrc={compareArrow}
              trendUpSrc={compareUp}
              trendDownSrc={compareDown}
            />
          ) : (
            <div
              key={item.key || item.label}
              className={`${prefix}-compare-empty`}
            >
              <div className={`${prefix}-compare-empty-label-side`}>
                <Image
                  src={compareArrow}
                  alt=""
                  width={17.333}
                  height={10}
                  wrapperClassName={`${prefix}-compare-empty-dot`}
                />
                <span className={`${prefix}-compare-empty-label`}>
                  {item.label}
                </span>
              </div>
              <span className={`${prefix}-compare-empty-value`}>-</span>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

export default function NighttimeLeakage(props) {
  const {
    className,
    style,
    model,
    width = 1568,
    partitionName,
    partitionId,
    partitionInfo,
    partitionAreaId,
    timeType,
    timeValue,
    startDate,
    endDate,
    queryParams = EMPTY_QUERY,
    requestDisabled = false,
    ...otherProps
  } = props;
  const [remoteModel, setRemoteModel] = useState(null);
  const [fetchState, setFetchState] = useState(INITIAL_FETCH_STATE);
  const isApiMode = !model && !requestDisabled;

  useEffect(() => {
    if (model || requestDisabled) {
      setRemoteModel(null);
      setFetchState(INITIAL_FETCH_STATE);
      return undefined;
    }

    const baseQuery = {
      partitionId,
      partitionInfo,
      partitionAreaId,
      timeType,
      timeValue,
      startDate,
      endDate,
      ...queryParams,
    };
    const summaryParams = buildNighttimeLeakageSummaryParams(baseQuery);
    const trendParams = buildNighttimeLeakageTrendParams(baseQuery);

    if (!summaryParams || !trendParams) {
      setRemoteModel(
        buildNighttimeLeakageViewModelFromApi({
          summary: {},
          trend: [],
        }),
      );
      setFetchState({
        loading: false,
        loaded: true,
        hasData: false,
        hasChartData: false,
      });
      return undefined;
    }

    let cancelled = false;
    setFetchState({
      loading: true,
      loaded: false,
      hasData: false,
      hasChartData: false,
    });

    Promise.all([
      fetchNightMinFlowSummary(summaryParams),
      fetchNightMinFlowTrend(trendParams),
    ])
      .then(([summaryData, trendRows]) => {
        if (!cancelled) {
          const payload = {
            summary: summaryData,
            trend: trendRows,
            partitionName,
          };

          setRemoteModel(buildNighttimeLeakageViewModelFromApi(payload));
          setFetchState({
            loading: false,
            loaded: true,
            hasData: hasNighttimeLeakageApiData(payload),
            hasChartData: hasNighttimeLeakageChartData(payload),
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setRemoteModel(
            buildNighttimeLeakageViewModelFromApi({
              summary: {},
              trend: [],
            }),
          );
          setFetchState({
            loading: false,
            loaded: true,
            hasData: false,
            hasChartData: false,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    endDate,
    model,
    partitionName,
    partitionId,
    partitionAreaId,
    partitionInfo,
    queryParams,
    requestDisabled,
    startDate,
    timeType,
    timeValue,
  ]);

  const resolvedModel = useMemo(
    () => normalizeNighttimeLeakageModel(
      {
        ...(model || remoteModel || EMPTY_QUERY),
        partitionName,
      },
      { useStaticFallback: !isApiMode },
    ),
    [isApiMode, model, partitionName, remoteModel],
  );
  const chartData = useMemo(
    () => toNighttimeLeakageLineChartData(resolvedModel),
    [resolvedModel],
  );
  const showLoading = isApiMode && fetchState.loading;
  const showChartEmpty = isApiMode && fetchState.loaded && !fetchState.hasChartData;

  return (
    <div
      className={classNames(prefix, className)}
      style={{
        width,
        '--module-width': `${width}px`,
        ...style,
      }}
      {...otherProps}
    >
      <MarketingContainer
        title={resolvedModel.title}
        subTitle={resolvedModel.subTitle}
        titleType="special"
        width={width}
        height={407}
        className={`${prefix}-container`}
        headerClassName={`${prefix}-header`}
        titleClassName={`${prefix}-title`}
        subTitleClassName={`${prefix}-sub-title`}
        bodyClassName={`${prefix}-body`}
      >
        {showLoading ? (
          <div className={`${prefix}-empty-wrap`}>
            <MyEmpty
              type="charts"
              text={NIGHTTIME_LEAKAGE_LOADING_TEXT}
              className={`${prefix}-empty`}
            />
          </div>
        ) : (
          <>
            <div className={`${prefix}-metrics-column`}>
              {resolvedModel.metrics.map((item) => (
                <MetricCard
                  key={item.key || item.label}
                  metric={item}
                />
              ))}
            </div>

            <div className={`${prefix}-chart-column`}>
              <div className={`${prefix}-chart-title-row`}>
                <div className={`${prefix}-chart-title`}>{resolvedModel.chartTitle}</div>
                {!showChartEmpty ? (
                  <div className={`${prefix}-chart-legends`}>
                    {resolvedModel.legend.map((item) => (
                      <div
                        key={item.key || item.label}
                        className={`${prefix}-chart-legend-item`}
                      >
                        <span
                          className={`${prefix}-chart-legend-line`}
                          style={{ backgroundColor: item.color }}
                        />
                        <span className={`${prefix}-chart-legend-text`}>{item.label}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className={`${prefix}-chart-main`}>
                {showChartEmpty ? (
                  <div className={`${prefix}-chart-empty-wrap`}>
                    <MyEmpty
                      type="charts"
                      text={NIGHTTIME_LEAKAGE_EMPTY_TEXT}
                      className={`${prefix}-chart-empty`}
                    />
                  </div>
                ) : (
                  <>
                    <div className={`${prefix}-chart-unit`}>(L)</div>
                    <MoreLineChart
                      data={chartData}
                      legend={resolvedModel.legend.map((item) => item.label)}
                      unit="m³/h"
                      color={resolvedModel.legend.map((item) => item.color)}
                      yAxisMax={resolvedModel.leftAxisTicks[0] || 0}
                      yAxisMin={0}
                      splitNumber={4}
                      gridLeft={8}
                      gridRight={20}
                      gridTop={6}
                      gridBottom={4}
                      showLegend={false}
                      showArea={false}
                      smooth={false}
                      lineWidth={2}
                      symbolSize={6}
                      className={`${prefix}-chart-base`}
                    />
                    <div className={`${prefix}-right-axis`}>
                      {resolvedModel.rightAxisTicks.map((item) => (
                        <span key={item} className={`${prefix}-right-axis-label`}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </MarketingContainer>
    </div>
  );
}
