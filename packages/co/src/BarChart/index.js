import React, { useMemo } from 'react';
import classNames from 'classnames';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { CHART_TOOLTIP_STYLE } from '../chartTooltipTheme';
import './index.less';

const prefix = 'co-bar-chart';

const DEFAULT_BAR_COLOR = '#009DFF';
const DEFAULT_LINE_COLOR = '#53CB74';
const DEFAULT_LEGEND = ['取水量', '日供水能力'];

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

function buildBarTooltipMarker(markerColor) {
  return `<span style="display:inline-block;margin-right:5px;border-radius:4px;width:10px;height:8px;background-color:${markerColor};"></span>`;
}

function buildLineTooltipMarker(markerColor) {
  return `<span style="display:inline-block;margin-right:5px;width:10px;height:2px;background-color:${markerColor};vertical-align:middle;"></span>`;
}

function formatTooltipValue(value) {
  return value === null || value === undefined || value === '' ? '-' : value;
}

function buildYAxisLabelStyle() {
  return {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'D-DIN Exp, DIN Alternate, sans-serif',
  };
}

function applyAxisRange(axis, { min, max, splitNumber }) {
  axis.min = min;

  if (max !== undefined) {
    axis.max = max;
    axis.interval = (max - min) / splitNumber;
  }

  return axis;
}

function buildLeftYAxis({ yAxisMin, yAxisMax, splitNumber }) {
  const axis = {
    type: 'value',
    splitNumber,
    position: 'left',
    axisLabel: buildYAxisLabelStyle(),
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
  };

  return applyAxisRange(axis, {
    min: yAxisMin,
    max: yAxisMax,
    splitNumber,
  });
}

function buildRightYAxis({
  rightYAxisMin = 0,
  rightYAxisMax,
  splitNumber = 4,
}) {
  const axis = {
    type: 'value',
    splitNumber,
    position: 'right',
    alignTicks: true,
    axisLabel: buildYAxisLabelStyle(),
    splitLine: {
      show: false,
    },
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
  };

  return applyAxisRange(axis, {
    min: rightYAxisMin,
    max: rightYAxisMax,
    splitNumber,
  });
}

function resolveLineYAxisIndex(lineConfig = {}) {
  if (lineConfig.yAxisIndex === 1 || lineConfig.useRightYAxis) {
    return 1;
  }

  return 0;
}

function buildCapacityMarkLine({
  capacitySeriesName,
  capacityLineColor,
  resolvedCapacity,
}) {
  return {
    markLine: {
      symbol: 'none',
      silent: true,
      z: 10,
      label: { show: false },
      lineStyle: {
        color: capacityLineColor,
        width: 2,
        type: 'solid',
      },
      data: [
        {
          name: capacitySeriesName,
          yAxis: Number(resolvedCapacity) || 0,
        },
      ],
    },
  };
}

export default function BarChart(props) {
  const {
    data = [],
    legend = DEFAULT_LEGEND,
    yAxisName = '',
    yAxisNameRight = '',
    unit = '',
    rightUnit = '',
    color = [DEFAULT_BAR_COLOR, DEFAULT_LINE_COLOR],
    capacity,
    capacityValue,
    lines = [],
    splitNumber = 4,
    gridLeft = 4,
    gridRight = 16,
    gridTop = 6,
    gridBottom = 2,
    containLabel = true,
    yAxisMax,
    yAxisMin = 0,
    rightYAxisMax,
    rightYAxisMin = 0,
    barWidth = 17,
    showLegend = true,
    xAxisLabelFormatter,
    className,
    style,
    ...otherProps
  } = props;

  const barColor = color[0] || DEFAULT_BAR_COLOR;
  const lineColor = color[1] || DEFAULT_LINE_COLOR;
  const resolvedCapacity = capacity?.value ?? capacityValue;
  const resolvedRightUnit = rightUnit || unit;
  const barSeriesName = legend[0] || DEFAULT_LEGEND[0];
  const capacitySeriesName =
    legend[1] || capacity?.name || DEFAULT_LEGEND[1];
  const capacityLineColor = capacity?.color ?? lineColor;

  const resolvedLines = useMemo(
    () =>
      lines.map((lineItem, index) => ({
        name: lineItem.name || legend[index + 1] || `折线${index + 1}`,
        data: lineItem.data || [],
        color: lineItem.color ?? lineColor,
        yAxisIndex: resolveLineYAxisIndex(lineItem),
        smooth: lineItem.smooth ?? true,
        lineWidth: lineItem.lineWidth ?? 2,
      })),
    [legend, lineColor, lines],
  );

  const capacityUsesRightYAxis =
    resolvedCapacity != null && resolveLineYAxisIndex(capacity) === 1;
  const hasRightYAxis =
    Boolean(yAxisNameRight) ||
    capacityUsesRightYAxis ||
    resolvedLines.some((lineItem) => lineItem.yAxisIndex === 1);

  const legendItems = useMemo(() => {
    if (!showLegend) {
      return [];
    }

    const items = [
      {
        name: barSeriesName,
        color: barColor,
        type: 'bar',
      },
    ];

    if (resolvedCapacity != null) {
      items.push({
        name: capacitySeriesName,
        color: capacityLineColor,
        type: 'line',
      });
    }

    resolvedLines.forEach((lineItem) => {
      items.push({
        name: lineItem.name,
        color: lineItem.color,
        type: 'line',
      });
    });

    return items;
  }, [
    barColor,
    barSeriesName,
    capacityLineColor,
    capacitySeriesName,
    resolvedCapacity,
    resolvedLines,
    showLegend,
  ]);

  const option = useMemo(() => {
    const xAxisData = data.map((item) => item.name);
    const seriesData = data.map((item) => item.value);

    const chartOption = {
      tooltip: {
        trigger: 'axis',
        formatter(params) {
          const item = params[0];
          if (!item) {
            return '';
          }

          let res = `${item.name}<br>${buildBarTooltipMarker(barColor)}${barSeriesName}：${formatTooltipValue(item.value)}${unit}`;

          if (resolvedCapacity != null) {
            const capacityUnit = capacityUsesRightYAxis ? resolvedRightUnit : unit;
            res += `<br>${buildLineTooltipMarker(capacityLineColor)}${capacitySeriesName}：${formatTooltipValue(resolvedCapacity)}${capacityUnit}`;
          }

          resolvedLines.forEach((lineItem) => {
            const lineParam = params.find((param) => param.seriesName === lineItem.name);
            const lineValue = lineParam?.value ?? lineItem.data[item.dataIndex];
            const lineUnit = lineItem.yAxisIndex === 1 ? resolvedRightUnit : unit;
            res += `<br>${buildLineTooltipMarker(lineItem.color)}${lineItem.name}：${formatTooltipValue(lineValue)}${lineUnit}`;
          });

          return res;
        },
        ...CHART_TOOLTIP_STYLE,
        axisPointer: {
          type: 'shadow',
          shadowStyle: {
            color: 'rgba(22, 162, 248, 0.08)',
          },
        },
        confine: true,
      },
      grid: {
        top: gridTop,
        left: gridLeft,
        right: gridRight,
        bottom: gridBottom,
        containLabel,
      },
      xAxis: {
        type: 'category',
        data: xAxisData,
        axisLabel: {
          color: '#fff',
          fontSize: 12,
          fontFamily: 'D-DIN Exp, DIN Alternate, sans-serif',
          hideOverlap: true,
          ...(xAxisLabelFormatter ? { formatter: xAxisLabelFormatter } : null),
        },
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
      },
      yAxis: hasRightYAxis
        ? [
            buildLeftYAxis({ yAxisMin, yAxisMax, splitNumber }),
            buildRightYAxis({
              rightYAxisMin,
              rightYAxisMax,
              splitNumber,
            }),
          ]
        : buildLeftYAxis({ yAxisMin, yAxisMax, splitNumber }),
      series: [
        {
          name: barSeriesName,
          type: 'bar',
          barWidth,
          yAxisIndex: 0,
          data: seriesData,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#B4DCFF' },
              { offset: 0.04, color: barColor },
              { offset: 0.5, color: hexToRgba(barColor, 0.5) },
              { offset: 1, color: 'rgba(0, 157, 255, 0)' },
            ]),
            opacity: 0.8,
          },
          ...(resolvedCapacity != null && !capacityUsesRightYAxis
            ? buildCapacityMarkLine({
                capacitySeriesName,
                capacityLineColor,
                resolvedCapacity,
              })
            : {}),
        },
      ],
    };

    if (resolvedCapacity != null && capacityUsesRightYAxis) {
      chartOption.series.push({
        name: capacitySeriesName,
        type: 'line',
        yAxisIndex: 1,
        data: [],
        symbol: 'none',
        lineStyle: {
          opacity: 0,
        },
        ...buildCapacityMarkLine({
          capacitySeriesName,
          capacityLineColor,
          resolvedCapacity,
        }),
      });
    }

    resolvedLines.forEach((lineItem) => {
      chartOption.series.push({
        name: lineItem.name,
        type: 'line',
        yAxisIndex: lineItem.yAxisIndex,
        data: lineItem.data,
        smooth: lineItem.smooth,
        symbol: 'none',
        lineStyle: {
          color: lineItem.color,
          width: lineItem.lineWidth,
        },
        itemStyle: {
          color: lineItem.color,
        },
        z: 3,
      });
    });

    return chartOption;
  }, [
    barColor,
    barSeriesName,
    barWidth,
    capacityLineColor,
    capacitySeriesName,
    capacityUsesRightYAxis,
    containLabel,
    data,
    gridBottom,
    gridLeft,
    gridRight,
    gridTop,
    hasRightYAxis,
    resolvedCapacity,
    resolvedLines,
    resolvedRightUnit,
    rightYAxisMax,
    rightYAxisMin,
    splitNumber,
    unit,
    xAxisLabelFormatter,
    yAxisMax,
    yAxisMin,
  ]);

  const showHeader = yAxisName || yAxisNameRight || legendItems.length > 0;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      {showHeader ? (
        <div
          className={classNames(`${prefix}-header`, {
            [`${prefix}-header-dual`]: Boolean(yAxisNameRight),
          })}
        >
          {yAxisName ? (
            <span className={`${prefix}-y-axis-name`}>{yAxisName}</span>
          ) : (
            <span className={`${prefix}-y-axis-name ${prefix}-y-axis-name-empty`} />
          )}
          {legendItems.length > 0 && (
            <div className={`${prefix}-legend`}>
              {legendItems.map((item) => (
                <div key={item.name} className={`${prefix}-legend-item`}>
                  <span
                    className={classNames(`${prefix}-legend-icon`, {
                      [`${prefix}-legend-icon-bar`]: item.type === 'bar',
                      [`${prefix}-legend-icon-line`]: item.type === 'line',
                    })}
                    style={{ color: item.color }}
                  />
                  <span className={`${prefix}-legend-text`}>{item.name}</span>
                </div>
              ))}
            </div>
          )}
          {yAxisNameRight ? (
            <span className={`${prefix}-y-axis-name ${prefix}-y-axis-name-right`}>
              {yAxisNameRight}
            </span>
          ) : null}
        </div>
      ) : null}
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
