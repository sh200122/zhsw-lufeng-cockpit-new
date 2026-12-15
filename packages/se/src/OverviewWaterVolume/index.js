import React, { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { BarChart, Container, MoreLineChart, MyEmpty } from '@vtx/co';
import { DatePicker, Image, Tabs, Text } from '@vtx/ui';
import {
  OVERVIEW_WATER_VOLUME_METRICS,
  OVERVIEW_WATER_VOLUME_TABS,
  getOverviewWaterVolumeChartConfig,
} from './logic';
import {
  fetchOverviewWaterVolumeMetrics,
  fetchOverviewWaterVolumePredictionData,
  fetchOverviewWaterVolumeRealtimeTrendData,
  fetchOverviewWaterVolumeTrendData,
} from '../service/service';
import metricPanelBg from './assets/metricPanelBg.png';
import './index.less';

const prefix = 'se-overview-water-volume';
const DATE_PICKER_OPTIONS = [
  { key: 'year', label: '年' },
  { key: 'month', label: '月' },
];

function MetricCard({ item, className = '' }) {
  return (
    <div
      className={`${prefix}-metric ${className}`}
      style={{
        left: `${item.frameLeft || 0}px`,
        top: `${item.frameTop || 0}px`,
        width: `${item.frameWidth || 72}px`,
        height: `${item.height || 58}px`,
      }}
    >
      <Text
        text={item.value}
        className={`${prefix}-metric-value`}
        style={{
          left: `${item.valueCenterX || 36}px`,
          top: `${item.valueTop || 0}px`,
        }}
      />
      <div
        className={`${prefix}-metric-text`}
        style={{
          top: `${item.textTop || 28}px`,
          height: `${item.textHeight || 30}px`,
        }}
      >
        <Text
          text={item.title}
          className={`${prefix}-metric-title`}
          style={{
            width: `${item.titleWidth || 72}px`,
            left: `${item.titleOffsetX || 0}px`,
            top: `${item.titleTop || 0}px`,
          }}
        />
        <Text
          text={item.unit}
          className={`${prefix}-metric-unit`}
          style={{
            width: `${item.unitWidth || 72}px`,
            left: `${item.unitOffsetX || 0}px`,
            top: `${item.unitTop || 16}px`,
          }}
        />
      </div>
    </div>
  );
}

export default function OverviewWaterVolume() {
  const [mode, setMode] = useState('trend');
  const [selectedDate, setSelectedDate] = useState(() => dayjs('2025-01-01'));
  const [datePickerMode, setDatePickerMode] = useState('year');
  const [metrics, setMetrics] = useState(() => OVERVIEW_WATER_VOLUME_METRICS);
  const [realtimeTrendConfig, setRealtimeTrendConfig] = useState({});
  const [boardTrendConfig, setBoardTrendConfig] = useState({});
  const [forecastConfig, setForecastConfig] = useState({});
  const [realtimeTrendLoaded, setRealtimeTrendLoaded] = useState(false);
  const [boardTrendLoaded, setBoardTrendLoaded] = useState(false);
  const [forecastLoaded, setForecastLoaded] = useState(false);

  const chartConfig = useMemo(
    () =>
      getOverviewWaterVolumeChartConfig({
        forecastConfig,
        realtimeTrendConfig,
        boardTrendConfig,
      }),
    [boardTrendConfig, forecastConfig, realtimeTrendConfig],
  );
  const hasRealtimeTrendData = (chartConfig.middleTrend.data || []).some(
    (series) => Array.isArray(series) && series.some((item) => item?.value !== null && item?.value !== undefined),
  );
  const hasBoardTrendData = Array.isArray(chartConfig.trend.data?.[0])
    && chartConfig.trend.data[0].some((item) => item?.value !== null && item?.value !== undefined && item?.value !== '-');
  const hasForecastData = Array.isArray(chartConfig.forecast.data)
    && chartConfig.forecast.data.some((item) => item?.value !== null && item?.value !== undefined && item?.value !== '-');

  useEffect(() => {
    let cancelled = false;

    async function loadMetrics() {
      const nextMetrics = await fetchOverviewWaterVolumeMetrics();

      if (!cancelled && Array.isArray(nextMetrics) && nextMetrics.length > 0) {
        setMetrics(nextMetrics);
      }
    }

    loadMetrics();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadRealtimeTrendData() {
      const nextTrendConfig = await fetchOverviewWaterVolumeRealtimeTrendData();

      if (!cancelled && nextTrendConfig) {
        setRealtimeTrendConfig(nextTrendConfig);
        setRealtimeTrendLoaded(true);
      }
    }

    loadRealtimeTrendData();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadBoardTrendData() {
      const nextTrendConfig = await fetchOverviewWaterVolumeTrendData({
        picker: datePickerMode,
        date: selectedDate,
      });

      if (!cancelled && nextTrendConfig) {
        setBoardTrendConfig(nextTrendConfig);
        setBoardTrendLoaded(true);
      }
    }

    loadBoardTrendData();

    return () => {
      cancelled = true;
    };
  }, [datePickerMode, selectedDate]);

  useEffect(() => {
    if (mode !== 'forecast') {
      return undefined;
    }

    let cancelled = false;

    async function loadForecastData() {
      const nextForecastConfig = await fetchOverviewWaterVolumePredictionData();

      if (!cancelled && nextForecastConfig) {
        setForecastConfig(nextForecastConfig);
        setForecastLoaded(true);
      }
    }

    loadForecastData();

    return () => {
      cancelled = true;
    };
  }, [mode]);

  return (
    <div className={prefix}>
      <Container
        title="水量分析"
        className={`${prefix}-container`}
        headerClassName={`${prefix}-container-header`}
        bodyClassName={`${prefix}-container-body`}
      >
        <div className={`${prefix}-metrics`}>
          <Image
            src={metricPanelBg}
            wrapperClassName={`${prefix}-metrics-bg`}
            width={384}
            height={216}
            alt=""
          />
          <MetricCard
            item={metrics[0]}
            className={`${prefix}-metric-top`}
          />
          <MetricCard
            item={metrics[1]}
            className={`${prefix}-metric-left`}
          />
          <MetricCard
            item={metrics[2]}
            className={`${prefix}-metric-right`}
          />
          <MetricCard
            item={metrics[3]}
            className={`${prefix}-metric-bottom`}
          />
        </div>

        <div className={`${prefix}-trend-chart`}>
          {realtimeTrendLoaded && !hasRealtimeTrendData ? (
            <MyEmpty type="charts" text="暂无趋势数据" className={`${prefix}-chart-empty`} />
          ) : (
            <MoreLineChart
              data={chartConfig.middleTrend.data}
              legend={chartConfig.middleTrend.legend}
              yAxisName={chartConfig.middleTrend.unit}
              unit={chartConfig.middleTrend.unit}
              color={['#22C4FF', '#43D68F']}
              yAxisMax={chartConfig.middleTrend.yAxisMax}
              yAxisMin={0}
              splitNumber={4}
              showLegend
              showArea={false}
              smooth
              lineWidth={1.5}
              symbolSize={5}
              gridTop={8}
              gridLeft={0}
              gridRight={14}
              gridBottom={6}
              className={`${prefix}-line-chart`}
            />
          )}
        </div>

        <div className={`${prefix}-toolbar`}>
          <Tabs
            items={OVERVIEW_WATER_VOLUME_TABS}
            value={mode}
            onChange={setMode}
            className={`${prefix}-tabs`}
          />

          {mode !== 'forecast' ? (
            <DatePicker
              defaultPicker="year"
              pickerOptions={DATE_PICKER_OPTIONS}
              value={selectedDate}
              onChange={(_, dayjsValue) => {
                if (dayjsValue) {
                  setSelectedDate(dayjsValue);
                }
              }}
              onPickerChange={setDatePickerMode}
              width={201}
              className={`${prefix}-date-picker`}
            />
          ) : (
            <div className={`${prefix}-date-picker-placeholder`} />
          )}
        </div>

        <div className={`${prefix}-board`}>
          <div className={`${prefix}-board-main`}>
            {mode === 'trend' ? (
              boardTrendLoaded && !hasBoardTrendData ? (
                <MyEmpty type="charts" text="暂无水量趋势数据" className={`${prefix}-chart-empty`} />
              ) : (
                <BarChart
                  data={chartConfig.trend.data?.[0] || []}
                  legend={chartConfig.trend.legend}
                  yAxisName={chartConfig.trend.unit}
                  unit={chartConfig.trend.unit}
                  color={['#25C6FF']}
                  capacityValue={chartConfig.trend.capacityValue}
                  yAxisMax={chartConfig.trend.yAxisMax}
                  yAxisMin={0}
                  splitNumber={4}
                  showLegend
                  gridTop={8}
                  gridLeft={2}
                  gridRight={14}
                  gridBottom={36}
                  barWidth={12}
                  className={`${prefix}-bar-chart`}
                />
              )
            ) : (
              forecastLoaded && !hasForecastData ? (
                <MyEmpty type="charts" text="暂无水量预测数据" className={`${prefix}-chart-empty`} />
              ) : (
                <BarChart
                  data={chartConfig.forecast.data}
                  legend={chartConfig.forecast.legend}
                  yAxisName={chartConfig.forecast.unit}
                  unit={chartConfig.forecast.unit}
                  capacityValue={chartConfig.forecast.capacityValue}
                  color={['#25C6FF', '#43D68F']}
                  yAxisMax={chartConfig.forecast.yAxisMax}
                  yAxisMin={0}
                  splitNumber={4}
                  barWidth={12}
                  showLegend
                  gridTop={8}
                  gridLeft={2}
                  gridRight={10}
                  gridBottom={36}
                  className={`${prefix}-bar-chart`}
                />
              )
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
