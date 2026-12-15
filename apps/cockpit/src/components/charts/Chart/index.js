import React, { forwardRef, useRef, memo, useImperativeHandle } from 'react';
import ReactEcharts from 'echarts-for-react';
import { Spin } from 'antd';
import dayjs from 'dayjs';
import NoData from '@/components/Empty';
import styles from './index.less';
import { getUrlParam } from '@vtx/utils';

let color = ['dark', 'blue'].includes(getUrlParam("theme")) ? '#fff' : '#86909C';
let fontSize = '12px';

/**
 * 小数处理，默认2位
 * @param value
 * @param len
 * @returns {number|*}
 */
export const convertDecimal = (value, len = 2) => {
  if (value && String(value).indexOf('.') !== -1) {
    let [start, end] = String(value).split('.');
    if (String(end).length > len) {
      end = end.substring(0, len);
    }

    return Number(`${start}.${end}`);
  }

  return value;
};

/**
 * 转换饼图数据，处理占比截取为默认2位小数
 * @param data
 * @returns {*[]}
 */
export const convertPieData = data => {
  const _data = [];

  if (data?.length) {
    data = data.filter(v => Number(v.value));

    let total = 0;
    data.map(v => {
      if (v.value) {
        total += Number(v.value);
      }
    });

    data.map(v => {
      const { value } = v;
      let rate = ((value || 0) / total) * 100 || 0;
      rate = convertDecimal(rate);

      _data.push({
        ...v,
        rate,
      });
    });
  }

  return _data;
};

/**
 * 合并 xAxis 配置及数据
 * @param xAxis
 * @param data
 * @returns {*&{data: *[]}}
 */
export const mergeXAxisAndData = (xAxis, data) => {
  const times = [];
  if (data?.length) {
    const { field, format } = xAxis;

    if (field) {
      data.map(v => {
        let time = field ? v[field] : v;
        if (format) {
          time = dayjs(time).format(format);
        }
        times.push(time);
      });
    }
  }
  return { data: times, ...xAxis };
};

export const numberTo = (data, number, limit) => {
  if (number) {
    return (Number(data) / number).toFixed(limit || 2);
  }
  return data;
};

/**
 * 合并 series 和数据
 * @param series
 * @param data
 * @returns {*[]}
 */
export const mergeSeriesAndData = (series, data) => {
  let _series = [];

  series.map(s => {
    let seriesItem = {
      ...s,
    };

    if (data?.length && s.field) {
      seriesItem.data = [];
      data.map(v => {
        seriesItem.data.push(numberTo(v[s.field], s.numberTo));
      });
    }
    _series.push(seriesItem);
  });
  return _series;
};

/**
 * 合并配置和数据
 * @param options
 * @returns {{}}
 */
export const mergeConfigAndData = options => {
  const { xAxis, yAxis, series, data } = options;
  const val = {};

  if (!(data && (data.length || Object.keys(data).length))) {
    return options;
  }

  if (yAxis?.field) {
    val.yAxis = mergeXAxisAndData(yAxis, data);
  }

  if (xAxis?.field) {
    val.xAxis = mergeXAxisAndData(xAxis, data);
  }

  if (series?.length) {
    val.series = mergeSeriesAndData(series, data);
  }

  return { ...options, ...val };
};

const getUnit = (units, name) => {
  if (units && typeof units === 'object') {
    if (Array.isArray(units)) {
      return units.filter(item => item.name === name)[0]?.value;
    } else {
      return units?.[name] || '';
    }
  }

  return units || '';
};
/**
 * 获取 tooltip
 * @param options
 * @returns {*&{trigger: string}}
 */
const getTooltip = (options, unit, series) => {
  return {
    trigger: series[0]?.type === 'pie' ? 'item' : 'axis',
    confine: true, // 限制在图表区域里
    borderWidth: 0,
    formatter: function (params) {
      if (series[0]?.type === 'pie') {
        const currentUnit = getUnit(unit, params.name);
        return `${params.name}：${params.value}${currentUnit}`;
      }
      let res = options?.showUnit ? params[0].name + options.unit : params[0].name;
      for (let i = 0; i < params.length; i++) {
        const currentUnit = getUnit(unit, params[i].seriesName);
        let value = params[i].value || String(params[i].value) === '0' ? params[i].value : '--';
        res += `<br>${params[i].marker}${params[i].seriesName}：${value}${currentUnit}`;
      }
      return res;
    },
    ...options,
  };
};

/**
 * 获取 图例
 * @param options
 * @returns {*&{pageTextStyle: {color: string}, textStyle: {color: string}, type: string, pageIconInactiveColor: string, pageIconColor: string}}
 */
const getLegend = options => {
  return {
    type: 'scroll',
    left: 'center',
    itemGap: 12,
    textStyle: {
      color: color,
    },
    ...options,
  };
};

/**
 * 获取布局
 * @param grid
 * @param dataZoom
 * @returns {*&{top: string, left: number, bottom: string, right: number, containLabel: boolean}}
 */
const getGrid = (grid, dataZoom) => {
  return {
    left: 5,
    right: 5,
    top: 35,
    bottom: dataZoom?.show ? 30 : 10,
    containLabel: true,
    ...grid,
  };
};

/**
 * 获取 xAxis 单项
 * @param options 参数可以是: "[xx, xx]"、"{data: [xx, xx], ...}"
 * @returns {{axisLabel: {textStyle: {color: string}}, data: *, axisLine: {lineStyle: {color: string}}, axisTick: {show: boolean}, type: string, boundaryGap: boolean}}
 */
const getXAxisItem = options => {
  let { data, ...other } = Array.isArray(options) ? { data: options } : options;
  return {
    type: 'category',
    boundaryGap: true, // false 从0开始
    axisTick: { show: false },
    axisLabel: {
      textStyle: { fontSize, color },
    },
    axisLine: {
      show: true,
      lineStyle: {
        type: [3, 3],
        dashOffset: 3,
        color: '#E5E6EB',
      },
    },
    data,
    ...other,
  };
};

/**
 * 获取 xAxis 配置
 * @param xAxis 参数说明："[xx, xx]"、"[[xx, xx], [xx, xx]]"、"[{data: [xx, xx], ...}]"
 * @returns {(*&{axisLabel: {textStyle: {color: string}}, data, axisLine: {lineStyle: {color: string}}, axisTick: {show: boolean}, type: string, boundaryGap: boolean})|*[]}
 */
const getXAxis = xAxis => {
  if (xAxis) {
    if (typeof xAxis[0] === 'object') {
      let xAxis = [];
      xAxis.map(v => {
        xAxis.push(getXAxisItem(v));
      });

      return xAxis;
    }

    return getXAxisItem(xAxis);
  }

  return {
    show: false,
  };
};

/**
 * 获取单个 yAxis 配置
 * @param options 参数可以是："xx"、"{name: 'xx', ...其他配置}"
 * @returns {{axisLabel: {textStyle: {color: string}, showMaxLabel: boolean}, axisLine: {lineStyle: {color: string}}, axisTick: {show: boolean}, splitLine: {show: boolean}, nameTextStyle: {color: string}}}
 */
const getYAxisItem = options => {
  options = options || {};
  let { name, nameTextStyle, ...other } = typeof options === 'string' ? { name: options } : options;

  return {
    name,
    axisLabel: {
      textStyle: {
        color,
        fontSize,
      },
    },
    axisLine: {
      show: false,
      lineStyle: { color: '#E5E6EB', width: 1 },
    },
    axisTick: { show: false },
    splitLine: {
      show: true,
      lineStyle: {
        type: [3, 3],
        dashOffset: 3,
        color: '#E5E6EB',
      },
    },
    nameTextStyle: {
      fontSize,
      color,
      ...nameTextStyle,
    },
    ...other,
  };
};

/**
 * 获取 yAxis 配置
 * @param yAxis 参数可以是: "xx"、"['xx', 'xxx']"、"[{name: 'xx', ...其他配置}]"
 * @returns {{axisLabel: {textStyle: {color: string}, showMaxLabel: boolean}, axisLine: {lineStyle: {color: string}}, axisTick: {show: boolean}, splitLine: {show: boolean}, nameTextStyle: {color: string}}|*[]}
 */
const getYAxis = yAxis => {
  if (yAxis) {
    if (Array.isArray(yAxis)) {
      let _yAxis = [];
      yAxis.map((v, i) => {
        let options = typeof v === 'string' ? { name: v } : v;
        _yAxis.push(
          getYAxisItem({
            nameTextStyle: {
              padding: i === 0 ? [0, 30, 0, 0] : [0, 0, 0, 30],
            },
            ...options,
          }),
        );
      });

      return _yAxis;
    }

    return getYAxisItem(yAxis);
  }

  return {
    show: false,
  };
};

/**
 * 获取 折线图 数据项
 * @param name
 * @param data
 * @param other
 * @returns {*&{connectNulls: boolean, data, symbolSize: number, name, type: string, smooth: boolean}}
 */
const getLineSeries = ({ name, data, ...other }) => {
  return {
    type: 'line',
    symbol: 'circle',
    symbolSize: 0,
    smooth: true,
    connectNulls: true,
    name,
    data,
    ...other,
  };
};

/**
 * 获取 柱状图 数据项
 * @param name
 * @param data
 * @param other
 * @returns {*&{barMaxWidth: number, connectNulls: boolean, data, barMinWidth: number, name, type: string}}
 */
const getBarSeries = ({ name, data, type, ...other }) => {
  // 特殊样式处理
  return {
    type: 'bar',
    symbol: 'circle',
    barMaxWidth: 20,
    barMinWidth: 5,
    connectNulls: true,
    name,
    data,
    ...other,
  };
};

const getPictorialBar = ({ name, data, type, ...other }) => {
  return {
    type: 'pictorialBar',
    name,
    data,
    ...other,
  };
};

const getLingBarSeries = ({ name, data, type, lingColor, ...other }) => {
  return [
    {
      type: 'bar',
      barWidth: 20,
      name,
      data,
      ...other,
    },
    {
      name: name,
      data: data,
      type: 'pictorialBar',
      barMaxWidth: 10,
      symbol: 'diamond',
      symbolOffset: [0, '50%'],
      symbolSize: [20, 10],
      itemStyle: {
        color: getColor(lingColor || other.color),
      },
      silent: true, // 图形是否不响应和触发鼠标事件，默认为 false，即响应和触发鼠标事件。
      tooltip: { show: false },
      legend: { show: false },
      zlevel: 2,
    },
    {
      name: name,
      data: data,
      type: 'pictorialBar',
      barMaxWidth: 10,
      symbolPosition: 'end',
      symbol: 'diamond',
      symbolOffset: [0, '-50%'],
      symbolSize: [20, 10],
      itemStyle: {
        color: getColor(lingColor || other.color),
      },
      silent: true, // 图形是否不响应和触发鼠标事件，默认为 false，即响应和触发鼠标事件。
      tooltip: { show: false },
      legend: { show: false },
      zlevel: 2,
    },
  ];
};

const getNailBarSeries = ({ type, color, barLabelConfig, ...other }) => {
  const _color = Array.isArray(color) ? color : [color, color];
  return {
    type: 'bar',
    barWidth: 16,
    label: {
      show: true,
      formatter: () => {
        return '';
      },
      position: 'top',
      offset: [0, 4], // 相对于数据点的偏移量，[水平偏移, 垂直偏移]
      shadowColor: _color[0],
      backgroundColor: _color[0],
      shadowBlur: 10,
      width: 20,
      height: 4,
      ...barLabelConfig,
    },
    name,
    color,
    ...other,
  };
};

const getWordCloudSeries = ({ name, data }) => {
  return [
    {
      // name,
      type: 'wordCloud',
      //size: ['9%', '99%'],
      sizeRange: [14, 50],
      //textRotation: [0, 45, 90, -45],
      rotationRange: [-45, 90],
      shape: 'circle',
      textPadding: 0,
      width: '100%',
      // 画布高
      height: '100%',
      autoSize: {
        enable: true,
        minSize: 6,
      },
      textStyle: {
        normal: {
          color: function () {
            return `rgb(${Math.round(Math.random() * 256)},${Math.round(
              Math.random() * 256,
            )},${Math.round(Math.random() * 256)})`;
          },
        },
        emphasis: {
          shadowBlur: 2,
          shadowColor: '#333',
        },
      },
      data,
    },
  ];
};

/**
 * 获取 饼图 数据项
 * @param name
 * @param data
 * @param other
 * @returns {*&{connectNulls: boolean, data, symbolSize: number, name, type: string, smooth: boolean}}
 */
const getPieSeries = ({ name, data, ...other }) => {
  return {
    type: 'pie',
    name,
    data,
    ...other,
  };
};

/**
 * 获取 散点图 数据项
 * @param name
 * @param data
 * @param other
 * @returns {*&{connectNulls: boolean, data, symbolSize: number, name, type: string, smooth: boolean}}
 */
const getScatterSeries = ({ name, data, ...other }) => {
  return {
    type: 'scatter',
    name,
    data,
    ...other,
  };
};

/**
 * 获取颜色
 * @param color 参数可为："#xxx", "['#xxx', '#xxx]"
 * @returns {string|{x: number, y: number, y2: number, x2: number, global: boolean, colorStops: *[], type: string}}
 */
export const getColor = color => {
  if (typeof color === 'string') {
    return color;
  } else if (Array.isArray(color)) {
    let colorStops = [];
    color.map((c, i) => {
      if (typeof c === 'string') {
        colorStops.push({
          offset: i,
          color: color[i], // 0% 处的颜色
        });
      } else {
        colorStops.push({
          offset: i,
          color: c.color, // 0% 处的颜色
          ...c,
        });
      }
    });

    return {
      type: 'linear',
      x: 0,
      y: 0,
      x2: 0,
      y2: 1,
      colorStops: colorStops,
      global: false, // 缺省为 false
    };
  }
};

/**
 * 获取区间渐变颜色
 * @param color 参数可为："#xxx", "['#xxx', '#xxx]"
 * @returns {{color: {x: number, y: number, y2: number, globalCoord: boolean, x2: number, colorStops: [{offset: number, color: string},{offset: number, color: string}], type: string}}}
 */
const getAreaColor = color => {
  let [start, end] = typeof color === 'string' ? [color, color] : color;

  return {
    color: {
      type: 'linear',
      x: 0,
      y: 0,
      x2: 0,
      y2: 1,
      colorStops: [
        { offset: 0, color: start } /*0% 处的颜色*/,
        { offset: 1, color: end } /* 100% 处的颜色*/,
      ],
      globalCoord: false, // 缺省为 false
    },
  };
};

/**
 * 获取数据
 * @param series 参数："{name, data, type, color, areaColor}"
 * @returns {*[]}
 */
const getSeries = series => {
  let _series = [];

  const FUN_MAP = {
    nailBar: getNailBarSeries, // 钉子柱状图
    bar: getBarSeries, // 柱状图
    lingBar: getLingBarSeries, // 立体柱状图
    line: getLineSeries, // 折线图
    pie: getPieSeries, // 饼图
    scatter: getScatterSeries, //散点图
    pictorialBar: getPictorialBar, // 自定义样式的柱状图
    wordCloud: getWordCloudSeries, // 词云图
  };

  series.map(v => {
    let { type, color, areaColor } = v;
    if (type === 'nailBar') {
      color = color || ['rgba(88,139,240,0.6)', 'rgba(138,177,255,0.2)'];
    }
    let _seriesItem;
    if (FUN_MAP[type]) {
      _seriesItem = FUN_MAP[type](v);
    } else {
      //其他类型
      _seriesItem = v;
    }
    // 自身颜色
    if (color) {
      if (Array.isArray(_seriesItem)) {
        _seriesItem[0].itemStyle = _seriesItem[0].itemStyle || {};
        _seriesItem[0].itemStyle.color = getColor(color);
      } else {
        _seriesItem.itemStyle = _seriesItem.itemStyle || {};
        _seriesItem.itemStyle.color = getColor(color);
      }
    }

    // 区间颜色
    if (areaColor && areaColor.length) {
      _seriesItem.areaStyle = getAreaColor(areaColor);
    }

    if (Array.isArray(_seriesItem)) {
      _series.push(..._seriesItem);
    } else {
      _series.push(_seriesItem);
    }
  });

  return _series;
};

const getDataZoom = options => {
  let _dataZoom = [];

  if (options?.show) {
    _dataZoom = options?.otherDataZoom
      ? options.otherDataZoom
      : [
        {
          type: 'slider',
          filterMode: 'none',
          height: 10,
          textStyle: {
            opacity: 0,
          },
          startValue: 0, // 开始的值
          endValue: 100, //  结束的值
          bottom: 10,
        },
        {
          type: 'inside',
          filterMode: 'none',
          height: 10,
          textStyle: {
            opacity: 0,
          },
        },
      ];
  }

  return _dataZoom;
};

const Chart = memo(
  forwardRef((props, ref) => {
    const {
      data,
      onEvents,
      color,
      legend,
      unit = '',
      tooltip,
      grid,
      xAxis,
      yAxis,
      height = '100%',
      series,
      loading = false,
      title,
      dataZoom,
      noDataText,
      style = {},
      imgStyle = {},
      noDataStyle = {},
      ...other
    } = mergeConfigAndData(props || {});

    let option = {
      title,
      legend: getLegend(legend),
      tooltip: getTooltip(tooltip, unit || (typeof yAxis === 'string' ? yAxis : ''), series),
      grid: getGrid(grid, dataZoom),
      xAxis: getXAxis(xAxis),
      yAxis: getYAxis(yAxis),
      series: getSeries(series),
      dataZoom: getDataZoom(dataZoom),
      ...other,
    };

    if (color) {
      option.color = color;
    }

    const chartRef = useRef({});

    useImperativeHandle(ref, () => ({
      ...chartRef.current,
    }));

    // 解决 echarts 点击空白地方不生效的问题
    const onClick = e => {
      if (onEvents?.onClick) {
        const chart = chartRef.current?.getEchartsInstance?.();
        if (chart) {
          const rect = chart.getDom().getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const pointInPixel = [x, y];
          if (chart.containPixel('grid', pointInPixel)) {
            const xIndex = chart.convertFromPixel({ seriesIndex: 0 }, [x, y])[0];
            onEvents?.onClick(xIndex);
          }
        }
      }
    };

    return (
      <div
        className={styles.chartWrap}
        onClick={onClick}
        style={{ height, width: '100%', ...style }}
      >
        <Spin spinning={loading}>
          {option.series?.[0]?.data?.length ? (
            <ReactEcharts
              ref={chartRef}
              option={option}
              notMerge
              lazyUpdate
              style={{ height: height || '100%' }}
              onEvents={onEvents}
            />
          ) : (
            <NoData
              text={noDataText}
              type="NO_CHART"
              style={{ width: '100%', ...noDataStyle }}
              imgStyle={imgStyle}
            />
          )}
        </Spin>
      </div>
    );
  }),
  (prevProps, nextProps) => {
    // 这个函数用于比较前后两个props是否相同
    // 如果相同，则不会重新渲染
    return JSON.stringify(prevProps) === JSON.stringify(nextProps);
  },
);
export default Chart;
