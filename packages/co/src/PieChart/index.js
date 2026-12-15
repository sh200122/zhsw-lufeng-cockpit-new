import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import ReactECharts from 'echarts-for-react';
import { Image, Text } from '@vtx/ui';
import { CHART_TOOLTIP_STYLE } from '../chartTooltipTheme';
import donutBg from './assets/donutBg.png';
import './index.less';

const prefix = 'co-pie-chart';

const DEFAULT_COLORS = [
  '#099ffa',
  '#0de66e',
  '#e5922a',
  '#fd6865',
  '#8A7FEE',
  '#F9C665',
  '#31d0c6',
  '#FAAB59',
  '#9932CC',
];
const LEGEND_ITEM_HEIGHT = 16;
const LEGEND_ITEM_GAP = 20;

const DEFAULT_DATA = [
  { name: '居民用户', value: 5007 },
  { name: '生产企业用户', value: 5007 },
  { name: '机关单位用户', value: 5007 },
  { name: '商业用户', value: 5008 },
];

function toNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

function getItemKey(item, index) {
  return item.key ?? item.name ?? index;
}

function buildTooltipMarker(color) {
  return `<span style="display:inline-block;margin-right:5px;border-radius:50%;width:8px;height:8px;background-color:${color};"></span>`;
}

function formatTooltipValue(value) {
  return value === null || value === undefined || value === '' ? '-' : value;
}

function buildPieData(data, gapValue) {
  const result = [];

  data.forEach((item, index) => {
    result.push({
      name: item.name,
      value: toNumber(item.value),
      itemStyle: {
        color: item.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length],
      },
    });

    if (index < data.length - 1 && gapValue > 0) {
      result.push({
        name: '',
        value: gapValue,
        itemStyle: { color: 'transparent' },
        tooltip: { show: false },
      });
    }
  });

  return result;
}

export default function PieChart(props) {
  const {
    data = DEFAULT_DATA,
    unit = '个',
    totalLabel = '总数(户)',
    total,
    precision = 0,
    gap,
    chartSize = 130,
    legendWidth = 260,
    legendScrollCount,
    showTooltip = true,
    donutBgSrc,
    className,
    style,
    ...otherProps
  } = props;

  const [hiddenKeys, setHiddenKeys] = useState(() => new Set());

  const resolvedData = useMemo(
    () =>
      (data || []).map((item, index) => ({
        ...item,
        color: item.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length],
      })),
    [data],
  );

  useEffect(() => {
    setHiddenKeys(new Set());
  }, [data]);

  const activeData = useMemo(
    () =>
      resolvedData.filter(
        (item, index) => !hiddenKeys.has(getItemKey(item, index)),
      ),
    [resolvedData, hiddenKeys],
  );

  const summary = useMemo(() => {
    if (total != null && total !== '') {
      return toNumber(total);
    }
    const sumValue = activeData.reduce(
      (acc, item) => acc + toNumber(item.value),
      0,
    );
    return Number(sumValue.toFixed(precision));
  }, [activeData, total, precision]);

  const gapValue = useMemo(() => {
    if (gap != null) {
      return gap;
    }
    const validValues = activeData
      .map((item) => toNumber(item.value))
      .filter((value) => value > 0);
    const minValue = Math.min(...validValues);
    if (!Number.isFinite(minValue) || minValue <= 0) {
      return 0;
    }
    const autoGap = minValue / Math.max(activeData.length, 1);
    return autoGap > 5 ? 5 : autoGap;
  }, [gap, activeData]);

  const chartOption = useMemo(
    () => ({
      animation: false,
      tooltip: showTooltip
        ? {
            trigger: 'item',
            formatter(params) {
              if (!params?.name) {
                return '';
              }

              const value = toNumber(params.value);
              const percent =
                summary > 0 ? ((value / summary) * 100).toFixed(1) : '0.0';
              const unitText = unit != null && unit !== '' ? unit : '';

              return `${buildTooltipMarker(params.color)}${
                params.name
              }：${formatTooltipValue(value)}${unitText} (${percent}%)`;
            },
            ...CHART_TOOLTIP_STYLE,
            className: `${prefix}-tooltip`,
            appendTo: 'body',
            extraCssText: `${CHART_TOOLTIP_STYLE.extraCssText} z-index: 1000;`,
            confine: true,
          }
        : {
            show: false,
          },
      series: [
        {
          type: 'pie',
          radius: ['66%', '88%'],
          center: ['50%', '50%'],
          silent: !showTooltip,
          label: { show: false },
          labelLine: { show: false },
          data: buildPieData(activeData, gapValue),
        },
      ],
    }),
    [activeData, gapValue, showTooltip, summary, unit],
  );

  const toggleLegendItem = (key) => {
    setHiddenKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const shouldScrollLegend =
    legendScrollCount > 0 && resolvedData.length > legendScrollCount;
  const legendMaxHeight =
    legendScrollCount > 0
      ? legendScrollCount * LEGEND_ITEM_HEIGHT +
        (legendScrollCount - 1) * LEGEND_ITEM_GAP
      : undefined;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <div
        className={`${prefix}-chart`}
        style={{ width: chartSize, height: chartSize }}
      >
        <Image
          src={donutBgSrc || donutBg}
          alt=""
          wrapperClassName={`${prefix}-donut-bg`}
          width={chartSize}
          height={chartSize}
        />
        <ReactECharts
          className={`${prefix}-echarts`}
          option={chartOption}
          style={{ width: chartSize, height: chartSize }}
          opts={{ renderer: 'canvas' }}
        />
        <div className={`${prefix}-center`}>
          <Text text={summary} className={`${prefix}-total`} />
          {totalLabel != null && totalLabel !== '' && (
            <Text text={totalLabel} className={`${prefix}-total-label`} />
          )}
        </div>
      </div>

      <div
        className={classNames(`${prefix}-legend`, {
          [`${prefix}-legend-scrollable`]: shouldScrollLegend,
        })}
        style={{
          width: legendWidth,
          maxHeight: shouldScrollLegend ? legendMaxHeight : undefined,
        }}
      >
        {resolvedData.map((item, index) => {
          const itemKey = getItemKey(item, index);
          const isHidden = hiddenKeys.has(itemKey);
          const value = toNumber(item.value);
          const percent =
            summary > 0 && !isHidden
              ? ((value / summary) * 100).toFixed(1)
              : '0.0';

          return (
            <div
              key={itemKey}
              className={classNames(`${prefix}-legend-item`, {
                [`${prefix}-legend-item-inactive`]: isHidden,
              })}
              onClick={() => toggleLegendItem(itemKey)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  toggleLegendItem(itemKey);
                }
              }}
            >
              <div className={`${prefix}-legend-left`}>
                <span
                  className={`${prefix}-legend-dot`}
                  style={{ borderColor: item.color }}
                  aria-hidden
                />
                <Text
                  text={item.name}
                  className={`${prefix}-legend-name`}
                  title={item.name}
                />
              </div>
              <div className={`${prefix}-legend-right`}>
                <div className={`${prefix}-legend-value-row`}>
                  <Text text={value} className={`${prefix}-legend-value`} />
                  {unit != null && unit !== '' && (
                    <Text text={unit} className={`${prefix}-legend-unit`} />
                  )}
                </div>
                <Text
                  text={`${percent}%`}
                  className={`${prefix}-legend-percent`}
                  style={isHidden ? undefined : { color: item.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
