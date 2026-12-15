import React, { useMemo } from 'react';
import classNames from 'classnames';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { CHART_TOOLTIP_STYLE } from '../chartTooltipTheme';
import {
  DEFAULT_BAR_COLORS,
  DEFAULT_DATA,
  DEFAULT_LEGEND,
  DEFAULT_LINE_COLOR,
  buildBarGradient,
  normalizeData,
} from './logic';
import './index.less';

const prefix = 'co-leakage-bar-line-chart';

function buildBarTooltipMarker(markerColor) {
  return `<span style="display:inline-block;margin-right:5px;border-radius:4px;width:10px;height:8px;background-color:${markerColor};"></span>`;
}

function buildLineTooltipMarker(markerColor) {
  return `<span style="display:inline-block;margin-right:5px;width:10px;height:2px;background-color:${markerColor};vertical-align:middle;"></span>`;
}

function formatTooltipValue(value) {
  return value === null || value === undefined || value === '' ? '-' : value;
}

export default function LeakageBarLineChart(props) {
  const {
    data = DEFAULT_DATA,
    legend = DEFAULT_LEGEND,
    yAxisName = '(个)',
    unit = '',
    barColors = DEFAULT_BAR_COLORS,
    lineColor = DEFAULT_LINE_COLOR,
    splitNumber = 4,
    gridLeft = 4,
    gridRight = 16,
    gridTop = 6,
    gridBottom = 2,
    yAxisMax = 200,
    yAxisMin = 0,
    barWidth = 12,
    lineWidth = 2,
    showLegend = false,
    smooth = true,
    className,
    style,
    ...otherProps
  } = props;

  const normalizedData = useMemo(() => normalizeData(data), [data]);
  const primaryBarColor = barColors[0] || DEFAULT_BAR_COLORS[0];
  const secondaryBarColor = barColors[1] || DEFAULT_BAR_COLORS[1];
  const barSeriesNames = [legend[0] || DEFAULT_LEGEND[0], legend[1] || DEFAULT_LEGEND[1]];
  const lineSeriesName = legend[2] || DEFAULT_LEGEND[2];

  const legendItems = useMemo(() => {
    if (!showLegend) {
      return [];
    }

    return [
      { name: barSeriesNames[0], color: primaryBarColor, type: 'bar' },
      { name: barSeriesNames[1], color: secondaryBarColor, type: 'bar' },
      { name: lineSeriesName, color: lineColor, type: 'line' },
    ];
  }, [
    lineColor,
    lineSeriesName,
    primaryBarColor,
    secondaryBarColor,
    barSeriesNames,
    showLegend,
  ]);

  const option = useMemo(() => {
    const xAxisData = normalizedData.map((item) => item.name);
    const bar1Data = normalizedData.map((item) => item.bar1);
    const bar2Data = normalizedData.map((item) => item.bar2);
    const lineData = normalizedData.map((item) => item.line);

    return {
      tooltip: {
        trigger: 'axis',
        formatter(params) {
          if (!params?.length) {
            return '';
          }

          let res = params[0].name;
          params.forEach((item) => {
            const marker =
              item.seriesType === 'line'
                ? buildLineTooltipMarker(lineColor)
                : buildBarTooltipMarker(
                    item.seriesIndex === 0 ? primaryBarColor : secondaryBarColor,
                  );
            res += `<br>${marker}${item.seriesName}：${formatTooltipValue(item.value)}${unit}`;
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
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: xAxisData,
        axisLabel: {
          color: '#fff',
          fontSize: 12,
          fontFamily: 'D-DIN Exp, DIN Alternate, sans-serif',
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
        max: yAxisMax,
        splitNumber,
        axisLabel: {
          color: '#fff',
          fontSize: 12,
          fontFamily: 'D-DIN Exp, DIN Alternate, sans-serif',
        },
        splitLine: {
          lineStyle: {
            type: 'dashed',
            color: 'rgba(255, 255, 255, 0.25)',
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
          name: barSeriesNames[0],
          type: 'bar',
          barWidth,
          barGap: '20%',
          data: bar1Data,
          itemStyle: {
            color: buildBarGradient(primaryBarColor, echarts),
            opacity: 0.8,
          },
          z: 1,
        },
        {
          name: barSeriesNames[1],
          type: 'bar',
          barWidth,
          data: bar2Data,
          itemStyle: {
            color: buildBarGradient(secondaryBarColor, echarts),
            opacity: 0.8,
          },
          z: 1,
        },
        {
          name: lineSeriesName,
          type: 'line',
          data: lineData,
          smooth,
          symbol: 'none',
          lineStyle: {
            color: lineColor,
            width: lineWidth,
          },
          itemStyle: {
            color: lineColor,
          },
          z: 3,
        },
      ],
    };
  }, [
    barSeriesNames,
    barWidth,
    gridBottom,
    gridLeft,
    gridRight,
    gridTop,
    lineColor,
    lineSeriesName,
    lineWidth,
    normalizedData,
    primaryBarColor,
    secondaryBarColor,
    smooth,
    splitNumber,
    unit,
    yAxisMax,
    yAxisMin,
  ]);

  const showHeader = yAxisName || legendItems.length > 0;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      {showHeader ? (
        <div className={`${prefix}-header`}>
          {yAxisName ? (
            <span className={`${prefix}-y-axis-name`}>{yAxisName}</span>
          ) : null}
          {legendItems.length > 0 ? (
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
