function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["data", "legend", "yAxisName", "unit", "color", "splitNumber", "gridLeft", "gridRight", "gridTop", "gridBottom", "yAxisMax", "yAxisMin", "showLegend", "showArea", "smooth", "lineWidth", "symbolSize", "seriesExtra", "thresholdLines"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : String(i); }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }
function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }
import React from 'react';
import { Chart } from '@vtx/ui';
import * as echarts from 'echarts';
import { jsx as _jsx } from "react/jsx-runtime";
export default function (props) {
  var _data$;
  var _props$data = props.data,
    data = _props$data === void 0 ? [] : _props$data,
    _props$legend = props.legend,
    legend = _props$legend === void 0 ? [] : _props$legend,
    _props$yAxisName = props.yAxisName,
    yAxisName = _props$yAxisName === void 0 ? '' : _props$yAxisName,
    _props$unit = props.unit,
    unit = _props$unit === void 0 ? '' : _props$unit,
    _props$color = props.color,
    color = _props$color === void 0 ? [] : _props$color,
    splitNumber = props.splitNumber,
    _props$gridLeft = props.gridLeft,
    gridLeft = _props$gridLeft === void 0 ? 20 : _props$gridLeft,
    _props$gridRight = props.gridRight,
    gridRight = _props$gridRight === void 0 ? 50 : _props$gridRight,
    _props$gridTop = props.gridTop,
    gridTop = _props$gridTop === void 0 ? 30 : _props$gridTop,
    _props$gridBottom = props.gridBottom,
    gridBottom = _props$gridBottom === void 0 ? 0 : _props$gridBottom,
    yAxisMax = props.yAxisMax,
    yAxisMin = props.yAxisMin,
    showLegend = props.showLegend,
    _props$showArea = props.showArea,
    showArea = _props$showArea === void 0 ? true : _props$showArea,
    _props$smooth = props.smooth,
    smooth = _props$smooth === void 0 ? true : _props$smooth,
    lineWidth = props.lineWidth,
    _props$symbolSize = props.symbolSize,
    symbolSize = _props$symbolSize === void 0 ? 4 : _props$symbolSize,
    _props$seriesExtra = props.seriesExtra,
    seriesExtra = _props$seriesExtra === void 0 ? [] : _props$seriesExtra,
    _props$thresholdLines = props.thresholdLines,
    thresholdLines = _props$thresholdLines === void 0 ? [] : _props$thresholdLines,
    otherProps = _objectWithoutProperties(props, _excluded);
  var hexToRgba = function hexToRgba(color) {
    var a = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
    // 移除前缀#符号
    var hexColor = color.replace(/^\s*#|\s*$/g, '');
    // 将三位十六进制转换为六位
    if (hexColor.length === 3) {
      hexColor = hexColor.replace(/(.)/g, '$1$1');
    }
    // 提取R、G、B各自的十六进制表示方式
    var r = parseInt(hexColor.substr(0, 2), 16);
    var g = parseInt(hexColor.substr(2, 2), 16);
    var b = parseInt(hexColor.substr(4, 2), 16);
    var rgb = a < 0 || a > 1 ? "rgb(".concat(r, ", ").concat(g, ", ").concat(b, ")") : "rgba(".concat(r, ", ").concat(g, ", ").concat(b, ", ").concat(a, ")");
    return rgb;
  };
  var lineOptions = {
    tooltip: {
      trigger: 'axis',
      formatter: function formatter(params) {
        var res = params[0].name;
        for (var i = 0; i < params.length; i++) {
          res += "<br>".concat(params[i].marker).concat(params[i].seriesName, "\uFF1A").concat(params[i].value).concat(unit);
        }
        return res;
      },
      backgroundColor: 'rgba(0,0,0,0.4)',
      borderColor: 'transparent',
      textStyle: {
        color: '#fff',
        fontSize: '14px'
      },
      axisPointer: {
        lineStyle: {
          color: 'rgba(255,255,255,0.3)'
        }
      },
      confine: true
    },
    grid: {
      top: gridTop,
      left: gridLeft,
      right: gridRight,
      bottom: gridBottom,
      containLabel: true
    },
    legend: {
      show: showLegend !== null && showLegend !== void 0 ? showLegend : legend === null || legend === void 0 ? void 0 : legend.length,
      icon: 'roundRect',
      itemWidth: 16,
      itemHeight: 2,
      data: legend,
      left: 'center',
      top: 0,
      textStyle: {
        color: '#fff',
        fontSize: '12px',
        fontFamily: 'ShiShangZhongHeiJianTi'
      }
    },
    xAxis: {
      type: 'category',
      data: (_data$ = data[0]) === null || _data$ === void 0 ? void 0 : _data$.map(function (item) {
        return item.name;
      }),
      axisLabel: {
        color: '#fff',
        fontSize: '12px'
      },
      axisLine: {
        show: false
      },
      boundaryGap: 0
    },
    yAxis: {
      name: yAxisName,
      nameTextStyle: {
        color: '#fff',
        fontSize: '12px'
      },
      nameGap: 12,
      type: 'value',
      axisLabel: {
        color: '#fff',
        fontSize: '12px'
      },
      splitLine: {
        lineStyle: {
          type: 'dashed',
          color: 'rgba(255,255,255,0.3)'
        }
      },
      axisLine: {
        show: false
      }
    },
    series: data.map(function (item, index) {
      return _objectSpread({
        name: legend[index],
        data: item.map(function (item) {
          return item.value;
        }),
        type: 'line',
        smooth: smooth,
        lineStyle: _objectSpread({
          color: color[index % color.length]
        }, lineWidth ? {
            width: lineWidth
          } : {}),
        itemStyle: {
          color: color[index % color.length]
        },
        areaStyle: showArea ? {
          normal: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
              offset: 0,
              color: color[index % color.length]
            }, {
              offset: 0.3,
              color: hexToRgba(color[index % color.length], 0.2)
            }, {
              offset: 1,
              color: 'transparent'
            }], false)
          }
        } : undefined,
        symbol: 'emptyCircle',
        symbolSize: symbolSize
      }, index === 0 && thresholdLines.length ? {
        markLine: {
          symbol: 'none',
          silent: true,
          z: 10,
          label: {
            show: false
          },
          lineStyle: {
            color: thresholdLines[0]?.color || color[1] || '#FAAD14',
            width: thresholdLines[0]?.width || 1,
            type: thresholdLines[0]?.type || 'dashed'
          },
          data: thresholdLines.map(function (line) {
            return {
              name: line.name,
              yAxis: Number(line.value) || 0,
              lineStyle: {
                color: line.color || thresholdLines[0]?.color || color[1] || '#FAAD14',
                width: line.width || thresholdLines[0]?.width || 1,
                type: line.type || thresholdLines[0]?.type || 'dashed'
              }
            };
          })
        }
      } : {}, seriesExtra[index] || {});
    })
  };
  if (splitNumber) {
    lineOptions.yAxis.splitNumber = splitNumber;
  }
  if (yAxisMax !== undefined) {
    lineOptions.yAxis.max = yAxisMax;
  }
  if (yAxisMin !== undefined) {
    lineOptions.yAxis.min = yAxisMin;
  }
  return /*#__PURE__*/_jsx(Chart, _objectSpread({
    options: lineOptions
  }, otherProps));
}
