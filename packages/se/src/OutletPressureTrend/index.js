import React, { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { Table } from 'antd';
import { GeneralModel, MyEmpty, ThresholdRangeLineChart } from '@vtx/co';
import { DateRangePicker, Image, Select, Tabs, Text } from '@vtx/ui';
import {
  fetchOutletPressureTrendChartData,
  fetchOutletPressureTrendPointOptions,
} from '../service/service';
import viewChartIcon from './assets/view-chart.svg';
import viewListIcon from './assets/view-list.svg';
import {
  buildOutletPressureTrendChartData,
  buildOutletPressureTrendTableData,
  OUTLET_PRESSURE_TREND_DEFAULT_DATA,
  OUTLET_PRESSURE_TREND_DEFAULT_POINT_OPTIONS,
  OUTLET_PRESSURE_TREND_LEGEND,
  OUTLET_PRESSURE_TREND_PERIOD_ITEMS,
  shouldShowOutletPressureTrendRange,
} from './logic';
import './index.less';

const prefix = 'se-outlet-pressure-trend';
const DEFAULT_RANGE = [dayjs().subtract(6, 'day').startOf('day'), dayjs().endOf('day')];
const EMPTY_CHART_DATA = [];
const TABLE_COLUMNS = [
  {
    title: '序号',
    dataIndex: 'index',
    key: 'index',
    width: 80,
  },
  {
    title: '上传时间',
    dataIndex: 'time',
    key: 'time',
    width: 180,
  },
  {
    title: '压力(MPa)',
    dataIndex: 'value',
    key: 'value',
    width: 120,
    align: 'right',
  },
  {
    title: '正常压力范围(MPa)',
    dataIndex: 'rangeText',
    key: 'rangeText',
    width: 160,
  },
  {
    title: '报警阈值上限(MPa)',
    dataIndex: 'alarmUpper',
    key: 'alarmUpper',
    width: 180,
    align: 'right',
  },
  {
    title: '报警阈值下限(MPa)',
    dataIndex: 'alarmLower',
    key: 'alarmLower',
    width: 180,
    align: 'right',
  },
];

function LegendItem({ color, label }) {
  return (
    <div className={`${prefix}-legend-item`}>
      <span className={`${prefix}-legend-line`} style={{ backgroundColor: color }} />
      <Text text={label} className={`${prefix}-legend-text`} />
    </div>
  );
}

function ViewButton({ active, icon, alt, onClick }) {
  return (
    <button
      type="button"
      className={`${prefix}-view-button${active ? ` ${prefix}-view-button-active` : ''}`}
      onClick={onClick}
    >
      <Image src={icon} width={16} height={16} alt={alt} />
    </button>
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

export default function OutletPressureTrend(props) {
  const {
    title = '出水压力趋势',
    facilityId,
    periodItems = OUTLET_PRESSURE_TREND_PERIOD_ITEMS,
    pointOptions = OUTLET_PRESSURE_TREND_DEFAULT_POINT_OPTIONS,
    defaultPeriod = 'week',
    defaultPoint = OUTLET_PRESSURE_TREND_DEFAULT_POINT_OPTIONS[0]?.key,
    defaultView = 'chart',
    defaultRange = DEFAULT_RANGE,
    chartData = EMPTY_CHART_DATA,
    unit = 'MPa',
    rangeMin = null,
    rangeMax = null,
    alarmValue = null,
    yAxisMin = 0,
    yAxisMax = null,
    onPeriodChange,
    onPointChange,
    onRangeChange,
    onViewChange,
    onClose,
    closable = true,
  } = props;

  const [period, setPeriod] = useState(defaultPeriod);
  const [point, setPoint] = useState(defaultPoint);
  const [pointItems, setPointItems] = useState(pointOptions);
  const [rangeValue, setRangeValue] = useState(defaultRange);
  const [viewMode, setViewMode] = useState(defaultView);
  const [chartPoints, setChartPoints] = useState(Array.isArray(chartData) ? chartData : []);
  const [chartUnit, setChartUnit] = useState(unit);
  const [currentRangeMin, setCurrentRangeMin] = useState(rangeMin);
  const [currentRangeMax, setCurrentRangeMax] = useState(rangeMax);
  const [currentAlarmUpper, setCurrentAlarmUpper] = useState(alarmValue);
  const [currentAlarmLower, setCurrentAlarmLower] = useState(null);
  const [chartLoaded, setChartLoaded] = useState(false);

  const chartConfig = useMemo(
    () =>
      buildOutletPressureTrendChartData({
        points: chartPoints,
        unit: chartUnit,
        rangeMin: currentRangeMin,
        rangeMax: currentRangeMax,
        alarmUpper: currentAlarmUpper,
        alarmLower: currentAlarmLower,
        yAxisMin,
        yAxisMax,
      }),
    [chartPoints, chartUnit, currentAlarmLower, currentAlarmUpper, currentRangeMax, currentRangeMin, yAxisMax, yAxisMin],
  );
  const tableData = useMemo(
    () =>
      buildOutletPressureTrendTableData({
        points: chartPoints,
        rangeMin: chartConfig.rangeMin,
        rangeMax: chartConfig.rangeMax,
        alarmUpper: chartConfig.alarmUpper,
        alarmLower: chartConfig.alarmLower,
      }),
    [chartConfig.alarmLower, chartConfig.alarmUpper, chartConfig.rangeMax, chartConfig.rangeMin, chartPoints],
  );

  const showRange = shouldShowOutletPressureTrendRange(period);
  const selectedPointLabel =
    pointItems.find((item) => item.key === point)?.label
    || pointOptions.find((item) => item.key === point)?.label
    || title;

  useEffect(() => {
    let cancelled = false;

    async function loadPointOptions() {
      const nextRows = await fetchOutletPressureTrendPointOptions({ facilityId });

      if (cancelled || !Array.isArray(nextRows) || nextRows.length === 0) {
        return;
      }

      const nextOptions = nextRows.map((item) => ({
        key: item.monitorItemCode,
        label: item.monitorItemName || item.factorName || item.monitorTypeName || item.monitorItemCode,
      }));

      setPointItems(nextOptions);
      setPoint((currentPoint) => {
        const matched = nextOptions.some((item) => item.key === currentPoint);
        return matched ? currentPoint : nextOptions[0].key;
      });
    }

    loadPointOptions();

    return () => {
      cancelled = true;
    };
  }, [facilityId]);
  useEffect(() => {
    let cancelled = false;

    async function loadChartData() {
      if (!point) {
        return;
      }

      setChartLoaded(false);

      const nextChartData = await fetchOutletPressureTrendChartData({
        period,
        range: rangeValue,
        monitorItemCode: point,
        facilityId,
      });

      if (cancelled || !nextChartData) {
        return;
      }

      if (Array.isArray(nextChartData.points) && nextChartData.points.length > 0) {
        setChartPoints(nextChartData.points);
      } else {
        setChartPoints([]);
      }

      if (nextChartData.unit) {
        setChartUnit(nextChartData.unit);
      }

      setCurrentRangeMin(nextChartData.rangeMin ?? null);
      setCurrentRangeMax(nextChartData.rangeMax ?? null);
      setCurrentAlarmUpper(nextChartData.alarmUpper ?? null);
      setCurrentAlarmLower(nextChartData.alarmLower ?? null);
      setChartLoaded(true);
    }

    loadChartData();

    return () => {
      cancelled = true;
    };
  }, [chartData, facilityId, period, point, rangeValue]);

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
            {showRange ? (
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
              items={pointItems}
              value={point}
              width={312}
              onChange={(nextPoint, item) => {
                setPoint(nextPoint);
                onPointChange?.(nextPoint, item);
              }}
            />
          </div>
          <div className={`${prefix}-toolbar-actions`}>
            <ViewButton
              active={viewMode === 'chart'}
              icon={viewChartIcon}
              alt="图表视图"
              onClick={() => {
                setViewMode('chart');
                onViewChange?.('chart');
              }}
            />
            <ViewButton
              active={viewMode === 'list'}
              icon={viewListIcon}
              alt="列表视图"
              onClick={() => {
                setViewMode('list');
                onViewChange?.('list');
              }}
            />
          </div>
        </div>

        {viewMode === 'chart' ? (
          <>
            <div className={`${prefix}-legend`}>
              <LegendItem color="#16E4FF" label={selectedPointLabel} />
              <LegendItem color="#4AFF6B" label={OUTLET_PRESSURE_TREND_LEGEND[1]} />
              <LegendItem color="#FF4A4A" label={OUTLET_PRESSURE_TREND_LEGEND[2]} />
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
                  rangeMin={chartConfig.rangeMin}
                  rangeMax={chartConfig.rangeMax}
                  alarmValue={chartConfig.alarmValue}
                alarmUpper={chartConfig.alarmUpper}
                alarmLower={chartConfig.alarmLower}
                legend={[
                  selectedPointLabel,
                  OUTLET_PRESSURE_TREND_LEGEND[1],
                  OUTLET_PRESSURE_TREND_LEGEND[2],
                ]}
                color="#16E4FF"
                  rangeColor="#4AFF6B"
                  alarmColor="#FF4A4A"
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
              />
              </div>
            )}
          </>
        ) : (
          chartLoaded && tableData.length === 0 ? (
            <div className={`${prefix}-empty-wrap`}>
              <MyEmpty type="data" text="暂无表格数据" className={`${prefix}-empty`} />
            </div>
          ) : (
            <div className={`${prefix}-table-wrap`}>
              <Table
                columns={TABLE_COLUMNS}
                dataSource={tableData}
                pagination={false}
                className={`${prefix}-table`}
                scroll={{ y: 156 }}
              />
            </div>
          )
        )}
      </GeneralModel>
    </div>
  );
}
