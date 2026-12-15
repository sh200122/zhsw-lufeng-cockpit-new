import React, { useMemo } from 'react';
import classNames from 'classnames';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import { CHART_TOOLTIP_STYLE } from '../chartTooltipTheme';
import {
  DEFAULT_BAR_COLORS,
  DEFAULT_LEGEND,
  DEFAULT_LINE_COLORS,
  buildBarGradient,
  hasRightYAxis,
  normalizeData,
  resolveLineData,
  resolveBarSeriesConfig,
  resolveLineSeriesConfig,
} from './logic';
import './index.less';

const prefix = 'co-multi-bar-line-chart';
const CSS_NAMED_COLORS = new Set([
  'aliceblue',
  'antiquewhite',
  'aqua',
  'aquamarine',
  'azure',
  'beige',
  'bisque',
  'black',
  'blanchedalmond',
  'blue',
  'blueviolet',
  'brown',
  'burlywood',
  'cadetblue',
  'chartreuse',
  'chocolate',
  'coral',
  'cornflowerblue',
  'cornsilk',
  'crimson',
  'cyan',
  'darkblue',
  'darkcyan',
  'darkgoldenrod',
  'darkgray',
  'darkgreen',
  'darkgrey',
  'darkkhaki',
  'darkmagenta',
  'darkolivegreen',
  'darkorange',
  'darkorchid',
  'darkred',
  'darksalmon',
  'darkseagreen',
  'darkslateblue',
  'darkslategray',
  'darkslategrey',
  'darkturquoise',
  'darkviolet',
  'deeppink',
  'deepskyblue',
  'dimgray',
  'dimgrey',
  'dodgerblue',
  'firebrick',
  'floralwhite',
  'forestgreen',
  'fuchsia',
  'gainsboro',
  'ghostwhite',
  'gold',
  'goldenrod',
  'gray',
  'green',
  'greenyellow',
  'grey',
  'honeydew',
  'hotpink',
  'indianred',
  'indigo',
  'ivory',
  'khaki',
  'lavender',
  'lavenderblush',
  'lawngreen',
  'lemonchiffon',
  'lightblue',
  'lightcoral',
  'lightcyan',
  'lightgoldenrodyellow',
  'lightgray',
  'lightgreen',
  'lightgrey',
  'lightpink',
  'lightsalmon',
  'lightseagreen',
  'lightskyblue',
  'lightslategray',
  'lightslategrey',
  'lightsteelblue',
  'lightyellow',
  'lime',
  'limegreen',
  'linen',
  'magenta',
  'maroon',
  'mediumaquamarine',
  'mediumblue',
  'mediumorchid',
  'mediumpurple',
  'mediumseagreen',
  'mediumslateblue',
  'mediumspringgreen',
  'mediumturquoise',
  'mediumvioletred',
  'midnightblue',
  'mintcream',
  'mistyrose',
  'moccasin',
  'navajowhite',
  'navy',
  'oldlace',
  'olive',
  'olivedrab',
  'orange',
  'orangered',
  'orchid',
  'palegoldenrod',
  'palegreen',
  'paleturquoise',
  'palevioletred',
  'papayawhip',
  'peachpuff',
  'peru',
  'pink',
  'plum',
  'powderblue',
  'purple',
  'rebeccapurple',
  'red',
  'rosybrown',
  'royalblue',
  'saddlebrown',
  'salmon',
  'sandybrown',
  'seagreen',
  'seashell',
  'sienna',
  'silver',
  'skyblue',
  'slateblue',
  'slategray',
  'slategrey',
  'snow',
  'springgreen',
  'steelblue',
  'tan',
  'teal',
  'thistle',
  'tomato',
  'turquoise',
  'violet',
  'wheat',
  'white',
  'whitesmoke',
  'yellow',
  'yellowgreen',
]);

function buildBarTooltipMarker(markerColor) {
  return `<span style="display:inline-block;margin-right:5px;border-radius:4px;width:10px;height:8px;background-color:${sanitizeCssColor(markerColor)};"></span>`;
}

function buildLineTooltipMarker(markerColor) {
  return `<span style="display:inline-block;margin-right:5px;width:14px;height:2px;background-color:${sanitizeCssColor(markerColor)};vertical-align:middle;"></span>`;
}

function formatTooltipValue(value) {
  return value === null || value === undefined || value === ''
    ? '-'
    : escapeHtml(value);
}

function resolveTooltipValue(value) {
  if (value && typeof value === 'object' && !Array.isArray(value) && 'value' in value) {
    return value.value;
  }

  return value;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeCssColor(color, fallback = '#ffffff') {
  const value = String(color || '').trim();
  const safeColorPattern =
    /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
  const safeRgbPattern =
    /^rgba?\(\s*(?:25[0-5]|2[0-4]\d|1?\d?\d)\s*,\s*(?:25[0-5]|2[0-4]\d|1?\d?\d)\s*,\s*(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)$/i;
  const safeHslPattern =
    /^hsla?\(\s*(?:360|3[0-5]\d|[12]?\d?\d)(?:deg)?\s*,\s*(?:100|\d?\d)%\s*,\s*(?:100|\d?\d)%(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)$/i;
  const safeKeywordPattern =
    /^(?:transparent)$/i;
  const safeNamedColorPattern = /^[a-z]+$/i;
  const unsafeDynamicColorPattern =
    /^(?:var\(|currentColor$|inherit$|initial$|unset$|revert$|revert-layer$)/i;

  if (unsafeDynamicColorPattern.test(value)) {
    return fallback;
  }

  if (
    safeColorPattern.test(value) ||
    safeRgbPattern.test(value) ||
    safeHslPattern.test(value) ||
    safeKeywordPattern.test(value) ||
    (safeNamedColorPattern.test(value) &&
      CSS_NAMED_COLORS.has(value.toLowerCase()))
  ) {
    return value;
  }

  return fallback;
}

function sanitizeChartColor(color) {
  const value = sanitizeCssColor(color);
  const safeConcretePattern =
    /^(?:#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})|rgba?\(\s*(?:25[0-5]|2[0-4]\d|1?\d?\d)\s*,\s*(?:25[0-5]|2[0-4]\d|1?\d?\d)\s*,\s*(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)|hsla?\(\s*(?:360|3[0-5]\d|[12]?\d?\d)(?:deg)?\s*,\s*(?:100|\d?\d)%\s*,\s*(?:100|\d?\d)%(?:\s*,\s*(?:0|1|0?\.\d+))?\s*\)|transparent|[a-z]+)$/i;

  if (
    safeConcretePattern.test(value) &&
    (
      value === 'transparent' ||
      !/^[a-z]+$/i.test(value) ||
      CSS_NAMED_COLORS.has(value.toLowerCase())
    )
  ) {
    return value;
  }

  return '#7996ff';
}

function buildAxisLabelStyle(axisLabelColor) {
  return {
    color: sanitizeCssColor(axisLabelColor, 'rgba(255, 255, 255, 0.5)'),
    fontSize: 12,
    fontFamily: 'Roboto, D-DIN Exp, DIN Alternate, sans-serif',
    lineHeight: 20,
  };
}

function applyAxisRange(axis, { min, max, splitNumber }) {
  axis.min = min;

  if (max !== undefined) {
    axis.max = max;

    if (
      Number.isFinite(min) &&
      Number.isFinite(max) &&
      Number.isFinite(splitNumber) &&
      splitNumber > 0 &&
      max > min
    ) {
      axis.interval = (max - min) / splitNumber;
    }
  }

  return axis;
}

function buildYAxis({
  position,
  name,
  min,
  max,
  splitNumber,
  showSplitLine,
  axisLabelColor,
}) {
  return applyAxisRange(
    {
      type: 'value',
      position,
      name,
      nameGap: 8,
      nameTextStyle: buildAxisLabelStyle(axisLabelColor),
      splitNumber,
      alignTicks: position === 'right',
      axisLabel: buildAxisLabelStyle(axisLabelColor),
      splitLine: {
        show: showSplitLine,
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
    { min, max, splitNumber },
  );
}

export default function MultiBarLineChart(props) {
  const {
    data = [],
    bars,
    lines,
    legend = DEFAULT_LEGEND,
    barColors = DEFAULT_BAR_COLORS,
    lineColors = DEFAULT_LINE_COLORS,
    yAxisName = '',
    yAxisNameRight = '',
    unit = '',
    rightUnit,
    splitNumber = 5,
    rightSplitNumber,
    gridLeft = 4,
    gridRight = 16,
    gridTop = 6,
    gridBottom = 2,
    containLabel = true,
    yAxisMax,
    yAxisMin,
    rightYAxisMax,
    rightYAxisMin,
    barWidth = 8,
    barGap = '20%',
    barCategoryGap = '36%',
    showNativeYAxisName = false,
    showLegend = true,
    xAxisLabelFormatter,
    axisLabelColor = 'rgba(255, 255, 255, 0.5)',
    className,
    style,
    chartStyle,
    ...otherProps
  } = props;

  const barConfig = useMemo(
    () =>
      resolveBarSeriesConfig({
        bars,
        legend,
        colors: barColors,
        data,
      }),
    [barColors, bars, data, legend],
  );

  const lineConfig = useMemo(
    () =>
      resolveLineSeriesConfig({
        lines,
        bars,
        legend,
        colors: lineColors,
        data,
        barCount: barConfig.length,
      }),
    [barConfig.length, bars, data, legend, lineColors, lines],
  );

  const normalizedData = useMemo(
    () => normalizeData(data, barConfig, lineConfig),
    [barConfig, data, lineConfig],
  );

  const resolvedRightUnit = rightUnit ?? unit;
  const useRightYAxis = hasRightYAxis({
    barConfig,
    lineConfig,
  });

  const legendItems = useMemo(() => {
    if (!showLegend) {
      return [];
    }

    return [
      ...barConfig.map((item) => ({
        name: item.name,
        color: item.color,
        type: 'bar',
      })),
      ...lineConfig.map((item) => ({
        name: item.name,
        color: item.color,
        type: 'line',
      })),
    ];
  }, [barConfig, lineConfig, showLegend]);

  const option = useMemo(() => {
    const xAxisData = normalizedData.map((item) => item.name);
    const allSeriesConfig = [...barConfig, ...lineConfig];

    return {
      tooltip: {
        trigger: 'axis',
        formatter(params) {
          if (!params?.length) {
            return '';
          }

          let res = escapeHtml(params[0].name);
          params.forEach((item) => {
            const seriesItem = allSeriesConfig[item.seriesIndex];
            const itemUnit =
              seriesItem?.unit ??
              (seriesItem?.yAxisIndex === 1 ? resolvedRightUnit : unit);
            const marker =
              item.seriesType === 'line'
                ? buildLineTooltipMarker(seriesItem?.color ?? item.color)
                : buildBarTooltipMarker(seriesItem?.color ?? item.color);

            const resolvedValue = resolveTooltipValue(item.value);
            const formattedValue = formatTooltipValue(resolvedValue);
            const hasValue =
              resolvedValue !== null &&
              resolvedValue !== undefined &&
              resolvedValue !== '';
            const suffix = hasValue ? escapeHtml(itemUnit) : '';

            res += `<br>${marker}${escapeHtml(item.seriesName)}: ${formattedValue}${suffix}`;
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
        containLabel,
      },
      xAxis: {
        type: 'category',
        data: xAxisData,
        axisLabel: {
          color: sanitizeCssColor(axisLabelColor, 'rgba(255, 255, 255, 0.5)'),
          fontSize: 12,
          fontFamily: 'Roboto, D-DIN Exp, DIN Alternate, sans-serif',
          lineHeight: 20,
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
      yAxis: useRightYAxis
        ? [
            buildYAxis({
              position: 'left',
              name: showNativeYAxisName ? yAxisName : undefined,
              min: yAxisMin,
              max: yAxisMax,
              splitNumber,
              showSplitLine: true,
              axisLabelColor,
            }),
            buildYAxis({
              position: 'right',
              name: showNativeYAxisName ? yAxisNameRight : undefined,
              min: rightYAxisMin,
              max: rightYAxisMax,
              splitNumber: rightSplitNumber ?? splitNumber,
              showSplitLine: false,
              axisLabelColor,
            }),
          ]
        : buildYAxis({
            position: 'left',
            name: showNativeYAxisName ? yAxisName : undefined,
            min: yAxisMin,
            max: yAxisMax,
            splitNumber,
            showSplitLine: true,
            axisLabelColor,
          }),
      series: [
        ...barConfig.map((seriesItem, seriesIndex) => {
          const chartSeriesColor = sanitizeChartColor(seriesItem.color);

          return {
            name: seriesItem.name,
            type: 'bar',
            barWidth: seriesItem.barWidth ?? barWidth,
            barGap,
            barCategoryGap: seriesIndex === 0 ? barCategoryGap : undefined,
            yAxisIndex: useRightYAxis ? seriesItem.yAxisIndex : 0,
            data: normalizedData.map((item) => item.barValues?.[seriesIndex]),
            itemStyle: {
              color: buildBarGradient(chartSeriesColor, echarts),
              opacity: seriesItem.opacity,
            },
            z: 1,
          };
        }),
        ...lineConfig.map((seriesItem, seriesIndex) => {
          const chartSeriesColor = sanitizeChartColor(seriesItem.color);

          return {
            name: seriesItem.name,
            type: 'line',
            yAxisIndex: useRightYAxis ? seriesItem.yAxisIndex : 0,
            data: resolveLineData(seriesItem, normalizedData, seriesIndex),
            smooth: seriesItem.smooth,
            symbol: seriesItem.symbol,
            lineStyle: {
              color: chartSeriesColor,
              width: seriesItem.lineWidth,
            },
            itemStyle: {
              color: chartSeriesColor,
            },
            z: 3,
          };
        }),
      ],
    };
  }, [
    barCategoryGap,
    barConfig,
    barGap,
    barWidth,
    axisLabelColor,
    containLabel,
    gridBottom,
    gridLeft,
    gridRight,
    gridTop,
    lineConfig,
    normalizedData,
    resolvedRightUnit,
    rightSplitNumber,
    rightYAxisMax,
    rightYAxisMin,
    showNativeYAxisName,
    splitNumber,
    unit,
    useRightYAxis,
    xAxisLabelFormatter,
    yAxisMax,
    yAxisMin,
    yAxisName,
    yAxisNameRight,
  ]);

  const showLeftHeaderAxisName = !showNativeYAxisName && yAxisName;
  const showRightHeaderAxisName = !showNativeYAxisName && useRightYAxis && yAxisNameRight;
  const showHeader =
    showLeftHeaderAxisName || showRightHeaderAxisName || legendItems.length > 0;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
    >
      {showHeader ? (
        <div
          className={classNames(`${prefix}-header`, {
            [`${prefix}-header-dual`]: Boolean(showRightHeaderAxisName),
          })}
        >
          {showLeftHeaderAxisName ? (
            <span className={`${prefix}-y-axis-name`} title={yAxisName}>
              {yAxisName}
            </span>
          ) : (
            <span
              className={`${prefix}-y-axis-name ${prefix}-y-axis-name-empty`}
            />
          )}
          {legendItems.length > 0 ? (
            <div className={`${prefix}-legend`}>
              {legendItems.map((item, index) => (
                <div
                  key={`${item.type}-${item.name}-${index}`}
                  className={`${prefix}-legend-item`}
                >
                  <span
                    className={classNames(`${prefix}-legend-icon`, {
                      [`${prefix}-legend-icon-bar`]: item.type === 'bar',
                      [`${prefix}-legend-icon-line`]: item.type === 'line',
                    })}
                    style={{ color: sanitizeChartColor(item.color) }}
                  />
                  <span className={`${prefix}-legend-text`} title={item.name}>
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          ) : null}
          {showRightHeaderAxisName ? (
            <span
              className={`${prefix}-y-axis-name ${prefix}-y-axis-name-right`}
              title={yAxisNameRight}
            >
              {yAxisNameRight}
            </span>
          ) : null}
        </div>
      ) : null}
      <ReactECharts
        {...otherProps}
        className={`${prefix}-chart`}
        option={option}
        notMerge
        lazyUpdate
        style={{ width: '100%', flex: 1, minHeight: 0, ...(chartStyle || {}) }}
      />
    </div>
  );
}
