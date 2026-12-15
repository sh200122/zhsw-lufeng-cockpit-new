import React, { useMemo } from 'react';
import classNames from 'classnames';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { CHART_TOOLTIP_STYLE } from '../chartTooltipTheme';
import {
  DEFAULT_COLORS,
  DEFAULT_DATA,
  DEFAULT_LEGEND,
  buildBarGradient,
  normalizeData,
  resolveSeriesConfig,
} from './logic';
import './index.less';

const prefix = 'co-more-bar-chart';

function buildBarTooltipMarker(markerColor) {
  return `<span style="display:inline-block;margin-right:5px;border-radius:4px;width:10px;height:8px;background-color:${markerColor};"></span>`;
}

function formatTooltipValue(value) {
  return value === null || value === undefined || value === '' ? '-' : value;
}

export default function MoreBarChart(props) {
  const {
    data = DEFAULT_DATA,
    series,
    legend = DEFAULT_LEGEND,
    colors = DEFAULT_COLORS,
    yAxisName = 'Y轴名称(单位)',
    unit = '',
    splitNumber = 4,
    gridLeft = 4,
    gridRight = 16,
    gridTop = 6,
    gridBottom = 2,
    yAxisMax = 100,
    yAxisMin = 0,
    barWidth = 8,
    barGap = '20%',
    barCategoryGap = '36%',
    showLegend = false,
    className,
    style,
    ...otherProps
  } = props;

  const seriesConfig = useMemo(
    () => resolveSeriesConfig({ series, legend, colors, data }),
    [colors, data, legend, series],
  );
  const normalizedData = useMemo(
    () => normalizeData(data, seriesConfig),
    [data, seriesConfig],
  );

  const legendItems = useMemo(() => {
    if (!showLegend) {
      return [];
    }

    return seriesConfig.map((item) => ({
      name: item.name,
      color: item.color,
      type: 'bar',
    }));
  }, [seriesConfig, showLegend]);

  const option = useMemo(() => {
    const xAxisData = normalizedData.map((item) => item.name);

    return {
      tooltip: {
        trigger: 'axis',
        formatter(params) {
          if (!params?.length) {
            return '';
          }

          let res = params[0].name;
          params.forEach((item) => {
            const seriesItem = seriesConfig[item.seriesIndex];
            const markerColor = seriesItem?.color ?? colors[item.seriesIndex];
            res += `<br>${buildBarTooltipMarker(markerColor)}${item.seriesName}：${formatTooltipValue(item.value)}${unit}`;
          });
          return res;
        },
        ...CHART_TOOLTIP_STYLE,
        axisPointer: {
          type: 'shadow',
          shadowStyle: {
            color: 'rgba(255, 255, 255, 0.05)',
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
          color: 'rgba(255, 255, 255, 0.5)',
          fontSize: 12,
          fontFamily: 'Roboto, D-DIN Exp, DIN Alternate, sans-serif',
          lineHeight: 20,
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
          color: 'rgba(255, 255, 255, 0.5)',
          fontSize: 12,
          fontFamily: 'Roboto, D-DIN Exp, DIN Alternate, sans-serif',
          lineHeight: 20,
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
      series: seriesConfig.map((seriesItem, seriesIndex) => ({
        name: seriesItem.name,
        type: 'bar',
        barWidth,
        barGap,
        barCategoryGap: seriesIndex === 0 ? barCategoryGap : undefined,
        data: normalizedData.map((item) => item.values?.[seriesIndex]),
        itemStyle: {
          color: buildBarGradient(seriesItem.color, echarts),
          opacity: 0.95,
        },
        z: 1,
      })),
    };
  }, [
    barCategoryGap,
    barGap,
    barWidth,
    colors,
    gridBottom,
    gridLeft,
    gridRight,
    gridTop,
    normalizedData,
    seriesConfig,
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
          ) : (
            <span
              className={`${prefix}-y-axis-name ${prefix}-y-axis-name-empty`}
            />
          )}
          {legendItems.length > 0 ? (
            <div className={`${prefix}-legend`}>
              {legendItems.map((item) => (
                <div key={item.name} className={`${prefix}-legend-item`}>
                  <span
                    className={classNames(`${prefix}-legend-icon`, {
                      [`${prefix}-legend-icon-bar`]: item.type === 'bar',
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
