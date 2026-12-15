import React, { useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import {
  Container,
  FanChart,
  InfoCard,
  MoreBarChart,
  MyEmpty,
  PieChart,
  ThreeDBarChart,
} from '@vtx/co';
import { AlarmStatusTabs, DateRangePicker } from '@vtx/ui';
import {
  fetchWaterFeeRecoveryBoard,
  fetchWaterFeeRecoveryPaymentChannel,
  fetchWaterFeeRecoveryTrend,
} from '../service/service';
import {
  buildWaterFeeCollectionBoardRequestParams,
  buildWaterFeeCollectionRequestParams,
  buildWaterFeeCollectionSectionRequestKey,
  getDefaultWaterFeeCollectionRange,
  getWaterFeeCollectionChartAxis,
  getWaterFeeCollectionDateRange,
  getWaterFeeCollectionModel,
  getWaterFeeCollectionPaymentChannelAxis,
  mergeWaterFeeCollectionApiData,
  WATER_FEE_COLLECTION_ACTIVE_TAB,
  WATER_FEE_COLLECTION_PAYMENT_CHANNEL_TAB,
  WATER_FEE_COLLECTION_TAB_ITEMS,
} from './logic';
import './index.less';

const prefix = 'se-water-fee-collection';
const DEFAULT_TITLE = '水费回收';
const EMPTY_INSIGHT = {
  prefix: '近-个月水费平均回收率为',
  averageRate: '-',
  highestLabel: '，最高 ',
  highestRate: '-',
  lowestLabel: '，最低 ',
  lowestRate: '-',
  suffix:
    '。建议推广多元化缴费方式：接入微信、支付宝、银行代扣、自助终端等，针对老年群体保留柜台现金支付的同时，提供网格员上门扫码服务。',
};
const EMPTY_METRICS = [
  {
    key: 'lastMonth',
    theme: 'cyan',
    value: '-',
    label: '上月水费回收率',
    compares: [
      { key: 'mom', label: '环比', value: '-' },
      { key: 'yoy', label: '同比', value: '-' },
    ],
    isEmpty: true,
  },
  {
    key: 'lastYear',
    theme: 'green',
    value: '-',
    label: '上年水费回收率',
    compares: [
      { key: 'yoy', label: '同比', value: '-' },
    ],
    isEmpty: true,
  },
];

function toNumber(value, fallback = 0) {
  const next = Number(value);

  return Number.isFinite(next) ? next : fallback;
}

function hasTrendValue(item) {
  return (
    toNumber(item?.receivable) > 0 ||
    toNumber(item?.actual) > 0 ||
    toNumber(item?.rate) > 0
  );
}

function hasPaymentChannelValue(channel) {
  return toNumber(channel?.value) > 0;
}

function hasWaterFeeTrendData(data) {
  const trend = Array.isArray(data?.trend) ? data.trend : [];

  return trend.some(hasTrendValue);
}

function hasWaterFeePaymentChannelData(data) {
  const paymentChannels = Array.isArray(data?.paymentChannels)
    ? data.paymentChannels
    : [];
  const paymentChannelTrend = Array.isArray(data?.paymentChannelTrend)
    ? data.paymentChannelTrend
    : Array.isArray(data?.paymentChannelMonthlyData)
      ? data.paymentChannelMonthlyData
      : Array.isArray(data?.channelTrend)
        ? data.channelTrend
        : [];

  return (
    paymentChannels.some(hasPaymentChannelValue) ||
    paymentChannelTrend.some((item) =>
      (Array.isArray(item?.channels) ? item.channels : []).some(
        hasPaymentChannelValue,
      ),
    )
  );
}

function InsightContent({ insight }) {
  return (
    <p className={`${prefix}-insight-text`}>
      <span>{insight.prefix}</span>
      <span className="co-info-card-num">{insight.averageRate}</span>
      <span>{insight.highestLabel}</span>
      <span className="co-info-card-num">{insight.highestRate}</span>
      <span>{insight.lowestLabel}</span>
      <span className="co-info-card-num">{insight.lowestRate}</span>
      <span>{insight.suffix}</span>
    </p>
  );
}

function getInitialModel(model) {
  return model
    ? getWaterFeeCollectionModel(model)
    : null;
}

function getInitialRange(model) {
  return model
    ? getWaterFeeCollectionDateRange(getWaterFeeCollectionModel(model))
    : getDefaultWaterFeeCollectionRange();
}

export default function WaterFeeCollection(props = {}) {
  const {
    className = '',
    model,
    style,
    activeTabKey = WATER_FEE_COLLECTION_ACTIVE_TAB,
    requestParams = {},
    onTabChange,
    ...otherProps
  } = props;

  const [resolvedModel, setResolvedModel] = useState(() => getInitialModel(model));
  const [currentTabKey, setCurrentTabKey] = useState(activeTabKey);
  const [rangeValue, setRangeValue] = useState(() => getInitialRange(model));
  const [boardFailed, setBoardFailed] = useState(false);
  const [sectionErrorMap, setSectionErrorMap] = useState({});

  const lastModelRef = useRef(model);
  const rangeValueRef = useRef(rangeValue);
  const sectionRequestKeyRef = useRef('');
  const boardDataRef = useRef(null);
  const trendCacheRef = useRef(new Map());
  const paymentChannelCacheRef = useRef(new Map());
  const requestScopeKeyRef = useRef('');

  const boardParams = buildWaterFeeCollectionBoardRequestParams(requestParams);
  const requestScopeKey = JSON.stringify(boardParams);
  const sectionRequestKey = buildWaterFeeCollectionSectionRequestKey(
    rangeValue,
    requestParams,
  );
  const trendErrorKey = `${WATER_FEE_COLLECTION_ACTIVE_TAB}:${sectionRequestKey}`;
  const paymentErrorKey = `${WATER_FEE_COLLECTION_PAYMENT_CHANNEL_TAB}:${sectionRequestKey}`;

  const buildResolvedApiModel = ({
    nextBoardData = boardDataRef.current,
    nextRangeValue = rangeValueRef.current,
    nextTrendData,
    nextPaymentChannelData,
    nextSectionRequestKey = sectionRequestKeyRef.current,
  } = {}) => {
    if (!nextBoardData) {
      return null;
    }

    const trendData =
      nextTrendData !== undefined
        ? nextTrendData
        : trendCacheRef.current.get(nextSectionRequestKey);
    const paymentChannelData =
      nextPaymentChannelData !== undefined
        ? nextPaymentChannelData
        : paymentChannelCacheRef.current.get(nextSectionRequestKey);
    const mergedData = mergeWaterFeeCollectionApiData({
      boardData: nextBoardData,
      trendData,
      paymentChannelData,
      rangeValue: nextRangeValue,
    });
    const nextModel = getWaterFeeCollectionModel(mergedData);
    const hasTrendSource = Array.isArray(mergedData?.trend);
    const paymentChannelTrendSource =
      mergedData?.paymentChannelTrend ||
      mergedData?.paymentChannelMonthlyData ||
      mergedData?.channelTrend;
    const hasPaymentChannelSource =
      Array.isArray(mergedData?.paymentChannels) ||
      Array.isArray(paymentChannelTrendSource);

    return {
      ...nextModel,
      metrics: EMPTY_METRICS.map((emptyMetric, index) => {
        const sourceMetric = index === 0
          ? nextBoardData?.lastMonthRate
          : nextBoardData?.lastYearRate;
        const normalizedMetric = nextModel.metrics?.[index];

        return Number.isFinite(Number(sourceMetric?.value))
          ? {
              ...normalizedMetric,
              theme: emptyMetric.theme,
              isEmpty: false,
            }
          : emptyMetric;
      }),
      chartData: hasTrendSource ? nextModel.chartData : [],
      insight: hasTrendSource ? nextModel.insight : EMPTY_INSIGHT,
      paymentChannels: hasPaymentChannelSource ? nextModel.paymentChannels : [],
      paymentChannelTrend: hasPaymentChannelSource
        ? nextModel.paymentChannelTrend
        : [],
      paymentChannelTotal: hasPaymentChannelSource
        ? nextModel.paymentChannelTotal
        : null,
    };
  };

  const syncResolvedModel = ({
    nextBoardData = boardDataRef.current,
    nextRangeValue = rangeValueRef.current,
    nextTrendData,
    nextPaymentChannelData,
    nextSectionRequestKey = sectionRequestKeyRef.current,
  } = {}) => {
    setResolvedModel(
      buildResolvedApiModel({
        nextBoardData,
        nextRangeValue,
        nextTrendData,
        nextPaymentChannelData,
        nextSectionRequestKey,
      }),
    );
  };

  useEffect(() => {
    rangeValueRef.current = rangeValue;
    sectionRequestKeyRef.current = sectionRequestKey;
  }, [rangeValue, sectionRequestKey]);

  useEffect(() => {
    if (!model) {
      lastModelRef.current = model;
      return;
    }

    const nextModel = getWaterFeeCollectionModel(model);

    setResolvedModel(nextModel);

    if (lastModelRef.current !== model) {
      setRangeValue(getWaterFeeCollectionDateRange(nextModel));
    }

    lastModelRef.current = model;
  }, [model]);

  useEffect(() => {
    if (model) {
      return;
    }

    if (requestScopeKeyRef.current === requestScopeKey) {
      return;
    }

    requestScopeKeyRef.current = requestScopeKey;
    boardDataRef.current = null;
    trendCacheRef.current = new Map();
    paymentChannelCacheRef.current = new Map();
    setResolvedModel(null);
    setBoardFailed(false);
    setSectionErrorMap({});
  }, [model, rangeValue, requestScopeKey]);

  useEffect(() => {
    if (model || boardDataRef.current) {
      return undefined;
    }

    let cancelled = false;

    async function loadBoard() {
      try {
        setBoardFailed(false);
        const data = await fetchWaterFeeRecoveryBoard(boardParams);

        if (cancelled || !data) {
          if (!cancelled) {
            setBoardFailed(true);
            setResolvedModel(null);
          }
          return;
        }

        boardDataRef.current = data;
        syncResolvedModel({ nextBoardData: data });
      } catch (error) {
        if (!cancelled) {
          setBoardFailed(true);
          setResolvedModel(null);
        }
      }
    }

    loadBoard();

    return () => {
      cancelled = true;
    };
  }, [model, requestScopeKey]);

  useEffect(() => {
    if (model) {
      return undefined;
    }

    let cancelled = false;

    const trendParams = buildWaterFeeCollectionRequestParams(
      rangeValue,
      requestParams,
    );
    const isTrendTab =
      currentTabKey !== WATER_FEE_COLLECTION_PAYMENT_CHANNEL_TAB;
    const cacheRef = isTrendTab
      ? trendCacheRef
      : paymentChannelCacheRef;
    const errorKey = isTrendTab ? trendErrorKey : paymentErrorKey;
    const cachedData = cacheRef.current.get(sectionRequestKey);

    syncResolvedModel({ nextSectionRequestKey: sectionRequestKey });

    if (cachedData) {
      setSectionErrorMap((prev) => ({
        ...prev,
        [errorKey]: false,
      }));
      return undefined;
    }

    async function loadSection() {
      try {
        const data = isTrendTab
          ? await fetchWaterFeeRecoveryTrend(trendParams)
          : await fetchWaterFeeRecoveryPaymentChannel(trendParams);

        if (cancelled || !data) {
          if (!cancelled) {
            setSectionErrorMap((prev) => ({
              ...prev,
              [errorKey]: true,
            }));
            syncResolvedModel({ nextSectionRequestKey: sectionRequestKey });
          }
          return;
        }

        cacheRef.current.set(sectionRequestKey, data);
        setSectionErrorMap((prev) => ({
          ...prev,
          [errorKey]: false,
        }));
        syncResolvedModel({
          nextSectionRequestKey: sectionRequestKey,
          nextTrendData: isTrendTab ? data : undefined,
          nextPaymentChannelData: isTrendTab ? undefined : data,
        });
      } catch (error) {
        if (!cancelled) {
          setSectionErrorMap((prev) => ({
            ...prev,
            [errorKey]: true,
          }));
          syncResolvedModel({ nextSectionRequestKey: sectionRequestKey });
        }
      }
    }

    loadSection();

    return () => {
      cancelled = true;
    };
  }, [currentTabKey, model, rangeValue, sectionRequestKey]);

  useEffect(() => {
    setCurrentTabKey(activeTabKey);
  }, [activeTabKey]);

  const viewModel = resolvedModel || {
    title: DEFAULT_TITLE,
    metrics: EMPTY_METRICS,
    chartData: [],
    paymentChannels: [],
    paymentChannelTrend: [],
    paymentChannelUnit: '个',
    paymentChannelTotalLabel: '总数',
    paymentChannelTotal: null,
    insight: EMPTY_INSIGHT,
  };
  const chartAxis = getWaterFeeCollectionChartAxis(viewModel.chartData);
  const paymentChannelAxis = getWaterFeeCollectionPaymentChannelAxis(
    viewModel.paymentChannelTrend,
  );
  const isPaymentChannelTab =
    currentTabKey === WATER_FEE_COLLECTION_PAYMENT_CHANNEL_TAB;
  const trendSectionData = trendCacheRef.current.get(sectionRequestKey);
  const paymentChannelSectionData =
    paymentChannelCacheRef.current.get(sectionRequestKey);
  const showBoardSectionEmpty = !model && boardFailed && !boardDataRef.current;
  const showTrendEmpty =
    !isPaymentChannelTab &&
    (
      showBoardSectionEmpty ||
      sectionErrorMap[trendErrorKey] ||
      (trendSectionData && !hasWaterFeeTrendData(trendSectionData))
    );
  const showPaymentChannelEmpty =
    isPaymentChannelTab &&
    (
      showBoardSectionEmpty ||
      sectionErrorMap[paymentErrorKey] ||
      (paymentChannelSectionData &&
        !hasWaterFeePaymentChannelData(paymentChannelSectionData))
    );
  const trendInsight = showTrendEmpty ? EMPTY_INSIGHT : (viewModel.insight || EMPTY_INSIGHT);
  const paymentChannelSeries = viewModel.paymentChannels.map((item) => ({
    key: item.key,
    name: item.name,
    color: item.color,
  }));
  const paymentChannelTrendChartData = viewModel.paymentChannelTrend.map(
    (item) => {
      const channelValues = Array.isArray(item?.channels)
        ? item.channels.reduce((acc, channel) => {
            acc[channel.key || channel.name] = toNumber(channel.value);
            return acc;
          }, {})
        : {};

      return {
        ...item,
        name: item.name,
        ...channelValues,
      };
    },
  );
  const paymentChannelChartMax =
    paymentChannelAxis.yAxisMax > 0 ? paymentChannelAxis.yAxisMax : 100;
  const paymentChannelChartData = paymentChannelTrendChartData.map((item) => ({
    name: item.name,
    ...paymentChannelSeries.reduce((acc, series) => {
      acc[series.key] = toNumber(item?.[series.key]);
      return acc;
    }, {}),
  }));

  return (
    <Container
      className={classNames(
        prefix,
        {
          [`${prefix}--payment-channel`]: isPaymentChannelTab,
        },
        className,
      )}
      title={viewModel.title}
      extra={(
        <DateRangePicker
          picker="month"
          variant="plain"
          format="YYYY-MM"
          value={rangeValue}
          width={180}
          onChange={(dates, dayjsValues) => {
            if (Array.isArray(dayjsValues) && dayjsValues[0] && dayjsValues[1]) {
              setRangeValue(dayjsValues);
            }
          }}
          style={{
            marginTop: '-2px',
          }}
        />
      )}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-body`}>
        <div className={`${prefix}-metrics`}>
          {viewModel.metrics.map((item) => (
            item.isEmpty ? (
              <div
                key={item.key}
                className={classNames(
                  `${prefix}-metric-empty-card`,
                  `${prefix}-metric-${item.theme}`,
                  `${prefix}-metric-${
                    item.compares.length > 1 ? 'double' : 'single'
                  }`,
                )}
              >
                <FanChart
                  className={classNames(
                    `${prefix}-metric`,
                    `${prefix}-metric-${item.theme}`,
                  )}
                  theme={item.theme}
                  value={0}
                  label={item.label}
                  tip="实收水费/应收水费*100%"
                  compares={[]}
                />
                <span className={`${prefix}-metric-empty-value`}>-</span>
                <div className={`${prefix}-metric-empty-compares`}>
                  {item.compares.map((compare) => (
                    <div
                      key={compare.key || compare.label}
                      className={`${prefix}-metric-empty-compare-item`}
                    >
                      <span className={`${prefix}-metric-empty-compare-label`}>
                        {compare.label}:
                      </span>
                      <span className={`${prefix}-metric-empty-compare-value`}>
                        -
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <FanChart
                key={item.key}
                className={classNames(
                  `${prefix}-metric`,
                  `${prefix}-metric-${item.theme}`,
                  `${prefix}-metric-${
                    item.compares.length > 1 ? 'double' : 'single'
                  }`,
                )}
                theme={item.theme}
                value={item.value}
                label={item.label}
                tip="实收水费/应收水费*100%"
                compares={item.compares}
              />
            )
          ))}
        </div>

        <AlarmStatusTabs
          className={`${prefix}-tabs`}
          items={WATER_FEE_COLLECTION_TAB_ITEMS}
          value={currentTabKey}
          onChange={(nextKey, item) => {
            setCurrentTabKey(nextKey);
            onTabChange?.(nextKey, item);
          }}
        />

        {isPaymentChannelTab ? (
          showPaymentChannelEmpty ? (
            <div className={`${prefix}-empty-wrap ${prefix}-payment-empty-wrap`}>
              <MyEmpty
                type="charts"
                text="暂无数据"
                className={`${prefix}-empty`}
              />
            </div>
          ) : (
            <div className={`${prefix}-payment-panel`}>
              <div className={`${prefix}-payment-chart-panel`}>
                <div className={`${prefix}-payment-chart-content`}>
                  <PieChart
                    className={`${prefix}-channel-chart`}
                    data={viewModel.paymentChannels}
                    unit={viewModel.paymentChannelUnit}
                    totalLabel={viewModel.paymentChannelTotalLabel}
                    total={viewModel.paymentChannelTotal}
                    precision={0}
                    chartSize={130}
                    legendWidth={225}
                    legendScrollCount={5}
                  />
                </div>
              </div>

              <div className={`${prefix}-payment-trend-panel`}>
                {paymentChannelSeries.length ? (
                  <MoreBarChart
                    className={`${prefix}-payment-trend-more-bar`}
                    data={paymentChannelChartData}
                    series={paymentChannelSeries}
                    yAxisName="(个)"
                    unit="个"
                    yAxisMax={paymentChannelChartMax}
                    splitNumber={4}
                    showLegend={false}
                    barWidth={8}
                    barGap={2}
                    barCategoryGap="38%"
                    gridLeft={4}
                    gridRight={0}
                    gridTop={12}
                    gridBottom={0}
                  />
                ) : null}
              </div>
            </div>
          )
        ) : (
          showTrendEmpty ? (
            <div className={`${prefix}-empty-wrap ${prefix}-trend-empty-wrap`}>
              <MyEmpty
                type="charts"
                text="暂无数据"
                className={`${prefix}-empty`}
              />
            </div>
          ) : (
            <div className={`${prefix}-chart-panel`}>
              <ThreeDBarChart
                className={`${prefix}-chart`}
                data={viewModel.chartData}
                yAxisName="(万元)"
                yAxisMax={chartAxis.yAxisMax}
                splitNumber={4}
                barWidthRatio={0.245}
                gridLeft={6}
                gridRight={0}
                gridTop={12}
                gridBottom={0}
              />
            </div>
          )
        )}

        {!isPaymentChannelTab ? (
          <InfoCard
            className={`${prefix}-insight`}
            bodyClassName={classNames(`${prefix}-insight-body`, {
              [`${prefix}-insight-body-empty`]: showTrendEmpty,
            })}
            style={{ height: 132 }}
            content={
              showTrendEmpty ? (
                <div className={`${prefix}-insight-empty-wrap`}>
                  <MyEmpty
                    type="charts"
                    text="暂无数据"
                    className={`${prefix}-empty ${prefix}-insight-empty`}
                  />
                </div>
              ) : (
                <InsightContent insight={trendInsight} />
              )
            }
          />
        ) : null}
      </div>
    </Container>
  );
}
