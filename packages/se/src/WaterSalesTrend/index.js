import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import { Container, MultiBarLineChart, MyEmpty } from '@vtx/co';
import { DateRangePicker } from '@vtx/ui';
import { fetchWaterSalesTrend } from '../service/service';
import {
  buildWaterSalesTrendRequestParams,
  createSafeWaterSalesTrendRequestKey,
  getWaterSalesTrendDisplayState,
  getDefaultWaterSalesTrendRange,
  normalizeWaterSalesTrendRange,
  normalizeWaterSalesTrendModel,
  selectActiveWaterSalesTrendRemoteModel,
  selectWaterSalesTrendSourceModel,
  WATER_SALES_TREND_MAX_MONTHS,
  WATER_SALES_TREND_CHART_UNIT_CONFIG,
  WATER_SALES_TREND_LEGEND,
  WATER_SALES_TREND_SERIES,
} from './logic';
import './index.less';

const prefix = 'se-water-sales-trend';
const EMPTY_REQUEST_PARAMS = {};
const BAR_SERIES = WATER_SALES_TREND_SERIES.filter((item) => item.type === 'bar');
const LINE_SERIES = WATER_SALES_TREND_SERIES.filter((item) => item.type === 'line');

export default function WaterSalesTrend(props = {}) {
  const {
    className,
    model,
    requestParams = EMPTY_REQUEST_PARAMS,
    rangeValue,
    onRangeChange,
    extra,
    style,
    ...otherProps
  } = props;
  const modelProvided = model !== null && model !== undefined;
  const [remoteModel, setRemoteModel] = useState(null);
  const [failedRequestKey, setFailedRequestKey] = useState(null);
  const [loading, setLoading] = useState(!modelProvided);
  const defaultRangeValue = useMemo(() => getDefaultWaterSalesTrendRange(), []);
  const [innerRangeValue, setInnerRangeValue] = useState(defaultRangeValue);
  const isControlledRange = rangeValue !== undefined && rangeValue !== null;
  useEffect(() => {
    if (isControlledRange) {
      setInnerRangeValue(rangeValue);
    } else {
      setInnerRangeValue(null);
    }
  }, [isControlledRange, rangeValue]);
  const effectiveRangeValue = isControlledRange ? rangeValue : innerRangeValue;
  const normalizedRangeValue = useMemo(
    () => normalizeWaterSalesTrendRange(effectiveRangeValue),
    [effectiveRangeValue],
  );
  const requestParamsForFetch = useMemo(
    () => buildWaterSalesTrendRequestParams(normalizedRangeValue, requestParams),
    [normalizedRangeValue, requestParams],
  );
  const requestIdentity = useMemo(
    () => createSafeWaterSalesTrendRequestKey(requestParamsForFetch),
    [requestParamsForFetch],
  );
  const { requestKey, requestKeyError } = requestIdentity;
  useEffect(() => {
    if (requestKeyError) {
      console.error('createWaterSalesTrendRequestKey failed', requestKeyError);
    }
  }, [requestKeyError]);
  useEffect(() => {
    if (modelProvided) {
      setFailedRequestKey(null);
      setLoading(false);
      setRemoteModel(null);
      return undefined;
    }

    if (remoteModel && remoteModel.requestKey === requestKey) {
      setFailedRequestKey(null);
      setLoading(false);
      return undefined;
    }

    let cancelled = false;
    const params = requestParamsForFetch;
    const currentRequestKey = requestKey;

    async function loadData() {
      try {
        setFailedRequestKey(null);
        setLoading(true);
        const data = await fetchWaterSalesTrend(params);
        if (!cancelled) {
          setRemoteModel({ requestKey: currentRequestKey, data });
          setLoading(false);
        }
      } catch (error) {
        if (!cancelled) {
          console.error('fetchWaterSalesTrend failed', error);
          setFailedRequestKey(currentRequestKey);
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [modelProvided, remoteModel, requestKey, requestKeyError, requestParamsForFetch]);

  const activeRemoteModel = selectActiveWaterSalesTrendRemoteModel({
    modelProvided,
    remoteModel,
    requestKey,
  });
  const effectiveLoading = (
    loading || (!modelProvided && remoteModel === null && failedRequestKey !== requestKey)
  );
  const isRefreshing = !modelProvided && remoteModel && remoteModel.requestKey !== requestKey && failedRequestKey !== requestKey;
  const allowStale = effectiveLoading || isRefreshing || failedRequestKey === requestKey;
  const displayRemoteModel = activeRemoteModel || (!modelProvided && allowStale ? remoteModel : null);
  const sourceModel = selectWaterSalesTrendSourceModel({
    allowStale,
    model,
    modelProvided,
    remoteModel: displayRemoteModel,
    requestKey,
  });
  const hasSourceData = Boolean(sourceModel);
  const viewModel = useMemo(
    () => normalizeWaterSalesTrendModel(hasSourceData ? sourceModel : { trend: [] }),
    [hasSourceData, sourceModel],
  );
  const { failed, showLoading, isEmpty } = getWaterSalesTrendDisplayState({
    activeRemoteModel: displayRemoteModel,
    failedRequestKey,
    loading: effectiveLoading,
    modelProvided,
    requestKey,
    viewModel,
  });
  const emptyText = failed ? '数据加载失败' : '暂无数据';
  const displayIsEmpty = isEmpty;
  const renderEmptyText = emptyText;
  const showRangePicker = !modelProvided || (isControlledRange && typeof onRangeChange === 'function');
  const rangePickerNode = showRangePicker ? (
    <DateRangePicker
      className={`${prefix}-range-picker`}
      value={normalizedRangeValue}
      variant="plain"
      picker="month"
      format="YYYY-MM"
      width={210}
      maxMonths={WATER_SALES_TREND_MAX_MONTHS}
      allowClear={false}
      onChange={(dates, dayjsValues, dateStrings) => {
        if (Array.isArray(dayjsValues) && dayjsValues[0] && dayjsValues[1]) {
          if (!isControlledRange && !modelProvided) {
            setInnerRangeValue(dayjsValues);
          }
        }
        onRangeChange?.(dates, dayjsValues, dateStrings);
      }}
    />
  ) : null;
  const headerExtra = extra === null || extra === undefined || extra === false ? (
    rangePickerNode
  ) : (
    <>
      {rangePickerNode}
      {extra}
    </>
  );

  return (
    <Container
      className={classNames(prefix, className)}
      extra={headerExtra}
      style={style}
      {...otherProps}
      title="售水量趋势"
    >
      {showLoading ? (
        <div className={`${prefix}-empty-wrap`}>
          <MyEmpty type="charts" text="加载中" className={`${prefix}-empty`} />
        </div>
      ) : displayIsEmpty ? (
        <div className={`${prefix}-empty-wrap`}>
          <MyEmpty type="charts" text={renderEmptyText} className={`${prefix}-empty`} />
        </div>
      ) : (
        <MultiBarLineChart
          className={`${prefix}-chart`}
          data={viewModel.chartData}
          legend={WATER_SALES_TREND_LEGEND}
          bars={BAR_SERIES}
          lines={LINE_SERIES}
          {...WATER_SALES_TREND_CHART_UNIT_CONFIG}
          yAxisMin={0}
          rightYAxisMin={0}
          rightYAxisMax={100}
          splitNumber={5}
          rightSplitNumber={5}
          barGap="40%"
          barCategoryGap="48%"
          gridLeft={4}
          gridRight={6}
          gridTop={6}
          gridBottom={0}
          chartStyle={{ height: 245 }}
        />
      )}
    </Container>
  );
}
