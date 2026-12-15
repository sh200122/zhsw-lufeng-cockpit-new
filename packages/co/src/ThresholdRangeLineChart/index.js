import React, { useMemo } from 'react';
import classNames from 'classnames';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { CHART_TOOLTIP_STYLE } from '../chartTooltipTheme';
import './index.less';

const prefix = 'co-threshold-range-line-chart';

const DEFAULT_LINE_COLOR = '#16E4FF';
const DEFAULT_RANGE_COLOR = '#4AFF6B';
const DEFAULT_ALARM_COLOR = '#FF4A4A';
const DEFAULT_LEGEND = ['出水压力', '正常压力范围', '报警阈值'];

function hexToRgba(color, alpha = 1) {
  const hexColor = String(color).replace(/^\s*#|\s*$/g, '');
  const normalized =
    hexColor.length === 3
      ? hexColor.replace(/(.)/g, '$1$1')
      : hexColor;
  const r = parseInt(normalized.substr(0, 2), 16);
  const g = parseInt(normalized.substr(2, 2), 16);
  const b = parseInt(normalized.substr(4, 2), 16);

  if (alpha < 0 || alpha > 1) {
    return `rgb(${r}, ${g}, ${b})`;
  }

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function buildTooltipMarker(markerColor) {
  return `<span style="display:inline-block;margin-right:5px;border-radius:50%;width:10px;height:10px;background-color:${markerColor};"></span>`;
}

function buildMarkLineData(range, rangeColor, alarmThreshold, alarmColor) {
  const lines = [];

  if (range?.min != null) {
    lines.push({
      name: range?.name ? `${range.name}-min` : 'range-min',
      yAxis: Number(range.min),
      lineStyle: {
        color: range?.color ?? rangeColor,
        width: 1,
        type: 'dashed',
      },
    });
  }

  if (range?.max != null) {
    lines.push({
      name: range?.name ? `${range.name}-max` : 'range-max',
      yAxis: Number(range.max),
      lineStyle: {
        color: range?.color ?? rangeColor,
        width: 1,
        type: 'dashed',
      },
    });
  }

  if (alarmThreshold?.upper != null) {
    lines.push({
      name: alarmThreshold?.name ? `${alarmThreshold.name}-upper` : 'alarm-upper',
      yAxis: Number(alarmThreshold.upper),
      lineStyle: {
        color: alarmThreshold?.color ?? alarmColor,
        width: 1,
        type: 'dashed',
      },
    });
  }

  if (alarmThreshold?.lower != null) {
    lines.push({
      name: alarmThreshold?.name ? `${alarmThreshold.name}-lower` : 'alarm-lower',
      yAxis: Number(alarmThreshold.lower),
      lineStyle: {
        color: alarmThreshold?.color ?? alarmColor,
        width: 1,
        type: 'dashed',
      },
    });
  }

  if (
    alarmThreshold?.upper == null
    && alarmThreshold?.lower == null
    && alarmThreshold?.value != null
  ) {
    lines.push({
      name: alarmThreshold?.name || 'alarm',
      yAxis: Number(alarmThreshold.value),
      lineStyle: {
        color: alarmThreshold?.color ?? alarmColor,
        width: 1,
        type: 'dashed',
      },
    });
  }

  return lines;
}

export default function ThresholdRangeLineChart(props) {
  const {
    data = [],
    unit = '',
    color = DEFAULT_LINE_COLOR,
    range,
    rangeMin,
    rangeMax,
    rangeColor = DEFAULT_RANGE_COLOR,
    alarmThreshold,
    alarmValue,
    alarmUpper,
    alarmLower,
    alarmColor = DEFAULT_ALARM_COLOR,
    legend = DEFAULT_LEGEND,
    showLegend = true,
    splitNumber = 4,
    boundaryGap = false,
    xAxisLabelFormatter,
    xAxisLabelLineHeight = 12,
    gridLeft = 4,
    gridRight = 16,
    gridTop = 6,
    gridBottom = 2,
    yAxisMax,
    yAxisMin = 0,
    showArea = true,
    smooth = true,
    lineWidth = 2,
    className,
    style,
    ...otherProps
  } = props;

  const resolvedRange = useMemo(
    () => ({
      ...range,
      min: range?.min ?? rangeMin,
      max: range?.max ?? rangeMax,
      color: range?.color ?? rangeColor,
    }),
    [range, rangeColor, rangeMax, rangeMin],
  );

  const resolvedAlarm = useMemo(
    () => ({
      ...alarmThreshold,
      value: alarmThreshold?.value ?? alarmValue,
      upper:
        alarmThreshold?.upper
        ?? alarmUpper
        ?? alarmThreshold?.value
        ?? alarmValue,
      lower: alarmThreshold?.lower ?? alarmLower,
      color: alarmThreshold?.color ?? alarmColor,
    }),
    [alarmColor, alarmLower, alarmThreshold, alarmUpper, alarmValue],
  );

  const legendItems = useMemo(() => {
    if (!showLegend) {
      return [];
    }

    return [
      { name: legend[0] || DEFAULT_LEGEND[0], color, dashed: false },
      {
        name: legend[1] || DEFAULT_LEGEND[1],
        color: resolvedRange.color,
        dashed: true,
      },
      {
        name: legend[2] || DEFAULT_LEGEND[2],
        color: resolvedAlarm.color,
        dashed: true,
      },
    ];
  }, [color, legend, resolvedAlarm.color, resolvedRange.color, showLegend]);

  const lineSeriesName = legend[0] || legendItems[0]?.name || DEFAULT_LEGEND[0];

  const option = useMemo(() => {
    const xAxisData = data.map((item) => item.name);
    const seriesData = data.map((item) => item.value);
    const xAxisLabelInterval =
      xAxisData.length <= 6
        ? 0
        : Math.max(1, Math.ceil(xAxisData.length / 6) - 1);
    const markLineData = buildMarkLineData(
      resolvedRange,
      rangeColor,
      resolvedAlarm,
      alarmColor,
    );
    const rangeDisplayName = legend[1] || resolvedRange.name || DEFAULT_LEGEND[1];
    const alarmDisplayName =
      legend[2] || resolvedAlarm.name || DEFAULT_LEGEND[2];

    const chartOption = {
      tooltip: {
        trigger: 'axis',
        formatter(params) {
          const item = params[0];
          if (!item) {
            return '';
          }

          let res = `${item.name}<br>${buildTooltipMarker(color)}${lineSeriesName}: ${item.value}${unit}`;

          if (resolvedRange.min != null && resolvedRange.max != null) {
            res += `<br>${buildTooltipMarker(resolvedRange.color)}${rangeDisplayName}: ${resolvedRange.min}~${resolvedRange.max}${unit}`;
          } else if (resolvedRange.min != null) {
            res += `<br>${buildTooltipMarker(resolvedRange.color)}${rangeDisplayName}: >=${resolvedRange.min}${unit}`;
          } else if (resolvedRange.max != null) {
            res += `<br>${buildTooltipMarker(resolvedRange.color)}${rangeDisplayName}: <=${resolvedRange.max}${unit}`;
          }

          if (resolvedAlarm.upper != null && resolvedAlarm.lower != null) {
            res += `<br>${buildTooltipMarker(resolvedAlarm.color)}${alarmDisplayName}: ${resolvedAlarm.lower}~${resolvedAlarm.upper}${unit}`;
          } else if (resolvedAlarm.upper != null) {
            res += `<br>${buildTooltipMarker(resolvedAlarm.color)}${alarmDisplayName}: <=${resolvedAlarm.upper}${unit}`;
          } else if (resolvedAlarm.lower != null) {
            res += `<br>${buildTooltipMarker(resolvedAlarm.color)}${alarmDisplayName}: >=${resolvedAlarm.lower}${unit}`;
          } else if (resolvedAlarm.value != null) {
            res += `<br>${buildTooltipMarker(resolvedAlarm.color)}${alarmDisplayName}: ${resolvedAlarm.value}${unit}`;
          }

          return res;
        },
        ...CHART_TOOLTIP_STYLE,
        axisPointer: {
          lineStyle: {
            color: 'rgba(255,255,255,0.3)',
          },
        },
        confine: true,
      },
      grid: {
        top: gridTop,
        left: gridLeft,
        right: gridRight,
        bottom: gridBottom,
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: xAxisData,
        boundaryGap,
        axisLabel: {
          color: '#fff',
          fontSize: 12,
          lineHeight: xAxisLabelLineHeight,
          fontFamily: 'Barlow, D-DIN Exp, sans-serif',
          letterSpacing: '0.375px',
          hideOverlap: true,
          interval: xAxisLabelInterval,
          showMinLabel: true,
          showMaxLabel: true,
          formatter: xAxisLabelFormatter,
        },
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
      },
      yAxis: {
        type: 'value',
        min: yAxisMin,
        splitNumber,
        axisLabel: {
          color: '#fff',
          fontSize: 12,
          lineHeight: 12,
          fontFamily: 'Barlow, D-DIN Exp, sans-serif',
          letterSpacing: '0.375px',
        },
        splitLine: {
          lineStyle: {
            type: 'dashed',
            color: 'rgba(255,255,255,0.25)',
          },
        },
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
      },
      series: [
        {
          name: lineSeriesName,
          type: 'line',
          data: seriesData,
          smooth,
          symbol: 'none',
          showSymbol: false,
          lineStyle: {
            color,
            width: lineWidth,
          },
          itemStyle: {
            color,
          },
          areaStyle: showArea
            ? {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: hexToRgba(color, 0.45) },
                  { offset: 0.35, color: hexToRgba(color, 0.12) },
                  { offset: 1, color: 'transparent' },
                ]),
              }
            : undefined,
          ...(markLineData.length
            ? {
                markLine: {
                  symbol: 'none',
                  silent: true,
                  z: 10,
                  label: { show: false },
                  lineStyle: {
                    width: 1,
                    type: 'dashed',
                  },
                  data: markLineData,
                },
              }
            : {}),
        },
      ],
    };

    if (yAxisMax !== undefined) {
      chartOption.yAxis.max = yAxisMax;
    }

    return chartOption;
  }, [
    alarmColor,
    boundaryGap,
    color,
    data,
    gridBottom,
    gridLeft,
    gridRight,
    gridTop,
    legend,
    lineSeriesName,
    lineWidth,
    rangeColor,
    resolvedAlarm,
    resolvedRange,
    showArea,
    smooth,
    splitNumber,
    unit,
    xAxisLabelFormatter,
    xAxisLabelLineHeight,
    yAxisMax,
    yAxisMin,
  ]);

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      {legendItems.length > 0 && (
        <div className={`${prefix}-legend`}>
          {legendItems.map((item) => (
            <div key={item.name} className={`${prefix}-legend-item`}>
              <span
                className={classNames(`${prefix}-legend-icon`, {
                  [`${prefix}-legend-icon-dashed`]: item.dashed,
                })}
                style={{ color: item.color }}
              />
              <span className={`${prefix}-legend-text`}>{item.name}</span>
            </div>
          ))}
        </div>
      )}
      <ReactECharts
        className={`${prefix}-chart`}
        option={option}
        notMerge
        lazyUpdate
        style={{ width: '100%', flex: 1, minHeight: 0 }}
      />
    </div>
  );
}
