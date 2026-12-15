import React, { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { GeneralModel, MyEmpty, ThresholdRangeLineChart } from '@vtx/co';
import { DateRangePicker, Select, Tabs, Text } from '@vtx/ui';
import { fetchWaterVolumeTrendChartData } from '../service/service';
import {
  buildWaterVolumeTrendChartData,
  shouldShowWaterVolumeTrendRange,
  WATER_VOLUME_TREND_PERIOD_ITEMS,
  WATER_VOLUME_TREND_POINT_OPTIONS,
} from './logic';
import './index.less';

const prefix = 'se-water-volume-trend';
const DEFAULT_RANGE = [dayjs().subtract(6, 'day').startOf('day'), dayjs().endOf('day')];

function LegendItem({ color, label }) {
  return (
    <div className={`${prefix}-legend-item`}>
      <span className={`${prefix}-legend-line`} style={{ backgroundColor: color }} />
      <Text text={label} className={`${prefix}-legend-text`} />
    </div>
  );
}

function formatTrendAxisLabel(value) {
  const text = String(value || '');
  if (!text) {
    return text;
  }

  const parsed = dayjs(text);
  if (parsed.isValid()) {
    return parsed.format('MM-DD HH:mm');
  }

  return text;
}

export default function WaterVolumeTrend(props) {
  const {
    title = '水量趋势',
    facilityId,
    periodItems = WATER_VOLUME_TREND_PERIOD_ITEMS,
    pointOptions = WATER_VOLUME_TREND_POINT_OPTIONS,
    defaultPeriod = 'week',
    defaultPoint = WATER_VOLUME_TREND_POINT_OPTIONS[0]?.key,
    defaultRange = DEFAULT_RANGE,
    yAxisMin = 0,
    yAxisMax = null,
    closable = true,
    onClose,
    onPeriodChange,
    onPointChange,
    onRangeChange,
  } = props;

  const [period, setPeriod] = useState(defaultPeriod);
  const [point, setPoint] = useState(defaultPoint);
  const [rangeValue, setRangeValue] = useState(defaultRange);
  const [chartPoints, setChartPoints] = useState([]);
  const [chartUnit, setChartUnit] = useState('');
  const [chartLoaded, setChartLoaded] = useState(false);

  const selectedPoint =
    pointOptions.find((item) => item.key === point) || pointOptions[0] || {};

  const chartConfig = useMemo(
    () =>
      buildWaterVolumeTrendChartData({
        points: chartPoints,
        unit: chartUnit,
        yAxisMin,
        yAxisMax,
      }),
    [chartPoints, chartUnit, yAxisMax, yAxisMin],
  );

  useEffect(() => {
    let cancelled = false;

    async function loadChartData() {
      setChartLoaded(false);

      const nextChartData = await fetchWaterVolumeTrendChartData({
        facilityId,
        period,
        range: rangeValue,
        monitorItemCode: point,
      });

      if (cancelled || !nextChartData) {
        return;
      }

      setChartPoints(Array.isArray(nextChartData.points) ? nextChartData.points : []);
      setChartUnit(nextChartData.unit || '');
      setChartLoaded(true);
    }

    loadChartData();

    return () => {
      cancelled = true;
    };
  }, [facilityId, period, point, rangeValue]);

  return (
    <div className={prefix}>
      <GeneralModel
        title={title}
        className={`${prefix}-container`}
        headerClassName={`${prefix}-container-header`}
        bodyClassName={`${prefix}-container-body`}
        titleBgWidth={1375}
        closable={closable}
        onClose={onClose}
      >
        <div className={`${prefix}-toolbar`}>
          <div className={`${prefix}-toolbar-left`}>
            <Tabs
              items={periodItems}
              value={period}
              onChange={(nextPeriod, item) => {
                setPeriod(nextPeriod);
                onPeriodChange?.(nextPeriod, item);
              }}
            />
            {shouldShowWaterVolumeTrendRange(period) ? (
              <DateRangePicker
                value={rangeValue}
                width={280}
                onChange={(dates, dayjsValues, dateStrings) => {
                  if (Array.isArray(dayjsValues) && dayjsValues[0] && dayjsValues[1]) {
                    setRangeValue(dayjsValues);
                  }
                  onRangeChange?.(dates, dayjsValues, dateStrings);
                }}
              />
            ) : null}
            <Select
              label="监测量："
              items={pointOptions}
              value={point}
              width={312}
              onChange={(nextPoint, item) => {
                setPoint(nextPoint);
                onPointChange?.(nextPoint, item);
              }}
            />
          </div>
        </div>

        <div className={`${prefix}-legend`}>
          <LegendItem color={selectedPoint.color || '#16E4FF'} label={selectedPoint.label || title} />
        </div>

        {chartLoaded && chartConfig.data.length === 0 ? (
          <div className={`${prefix}-empty-wrap`}>
            <MyEmpty type="charts" text="暂无曲线数据" className={`${prefix}-empty`} />
          </div>
        ) : (
          <div className={`${prefix}-chart-wrap`}>
            <ThresholdRangeLineChart
              showLegend={false}
              data={chartConfig.data}
              unit={chartConfig.unit}
              yAxisMin={chartConfig.yAxisMin}
              yAxisMax={chartConfig.yAxisMax}
              color={selectedPoint.color || '#16E4FF'}
              showArea
              smooth
              lineWidth={1.5}
              splitNumber={4}
              boundaryGap={['3%', '3%']}
              gridLeft={12}
              gridRight={36}
              gridTop={6}
              gridBottom={10}
              xAxisLabelFormatter={formatTrendAxisLabel}
              xAxisLabelLineHeight={12}
              className={`${prefix}-chart`}
              legend={[selectedPoint.label || title]}
            />
          </div>
        )}
      </GeneralModel>
    </div>
  );
}
