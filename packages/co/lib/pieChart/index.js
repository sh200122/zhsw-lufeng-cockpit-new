function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["data", "unit", "precision", "legendTop", "showSum", "sumTheme"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : String(i); }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }
function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }
import React, { useEffect, useRef, useState } from 'react';
import { Chart } from '@vtx/ui';
import sum from 'lodash/sum';
import min from 'lodash/min';
import flattenDeep from 'lodash/flattenDeep';
import classNames from 'classnames';
import "./style";
import { jsx as _jsx } from "react/jsx-runtime";
import { jsxs as _jsxs } from "react/jsx-runtime";
var colorList = ['#438EF7', '#40AAF3', '#62C4F9', '#20BB70', '#1DD27B', '#49E6A2', '#F2953A', '#FAAB59', '#F9C665', '#8A7FEE', '#9932CC'];
export default function Index(props) {
  var _props$data = props.data,
    data = _props$data === void 0 ? [] : _props$data,
    _props$unit = props.unit,
    unit = _props$unit === void 0 ? '' : _props$unit,
    _props$precision = props.precision,
    precision = _props$precision === void 0 ? 0 : _props$precision,
    _props$legendTop = props.legendTop,
    legendTop = _props$legendTop === void 0 ? 0 : _props$legendTop,
    _props$showSum = props.showSum,
    showSum = _props$showSum === void 0 ? true : _props$showSum,
    _props$sumTheme = props.sumTheme,
    sumTheme = _props$sumTheme === void 0 ? 'blue' : _props$sumTheme,
    otherProps = _objectWithoutProperties(props, _excluded);
  var _useState = useState(0),
    _useState2 = _slicedToArray(_useState, 2),
    width = _useState2[0],
    setWidth = _useState2[1];
  var _useState3 = useState(0),
    _useState4 = _slicedToArray(_useState3, 2),
    height = _useState4[0],
    setHeight = _useState4[1];
  var flag = useRef(Number(new Date())).current;
  var summaryData = Number(sum(data.map(function (item) {
    return item.value || 0;
  })).toFixed(precision));
  var interval = min(data.filter(function (item) {
    return item.value;
  }).map(function (item) {
    return item.value || 0;
  }));
  useEffect(function () {
    var chartDom = document.getElementsByClassName("pieChart-".concat(flag))[0];
    if (!chartDom) {
      return;
    }
    setWidth(chartDom.offsetWidth);
    setHeight(chartDom.offsetHeight);
  }, []);
  var showData = flattenDeep(data.map(function (item) {
    return [item, {
      name: '',
      value: interval ? interval / data.length > 5 ? 5 : interval / data.length : 0,
      itemStyle: {
        color: 'transparent'
      }
    }];
  }));
  var pieOptions = {
    legend: {
      data: showData.map(function (item, index) {
        return {
          name: item.name,
          textStyle: {
            color: colorList[index % colorList.length] // 图例文字颜色
          }
        };
      }).filter(function (item) {
        return item.name;
      }),
      show: true,
      orient: 'vertical',
      type: 'scroll',
      top: legendTop ? legendTop : 'middle',
      right: 14,
      icon: 'emptyCircle',
      itemWidth: 8,
      itemHeight: 8,
      pageIconSize: 8,
      pageIconColor: '#fff',
      // 翻页按钮的颜色
      pageIconInactiveColor: '#2f4554',
      // 翻页按钮不激活时（即翻页到头时）的颜色
      pageTextStyle: {
        color: '#fff'
      },
      tooltip: {
        show: true
      },
      formatter: function formatter(name) {
        var _data$filter;
        var current = data === null || data === void 0 || (_data$filter = data.filter(function (item) {
          return item.name == name;
        })) === null || _data$filter === void 0 ? void 0 : _data$filter[0];
        if (current) {
          var per = summaryData ? (current.value / summaryData * 100).toFixed(2) : 0;
          return "{name|".concat(name, "}{value|").concat(current.value, "}{unit|").concat(unit, "}{per|").concat(per, "%}");
        }
      },
      textStyle: {
        rich: {
          name: {
            color: '#fff',
            width: 80,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            fontFamily: 'ShiShangZhongHeiJianTi',
            fontSize: 14
          },
          value: {
            color: '#fff',
            width: 36,
            fontFamily: 'Barlow',
            fontSize: 16
          },
          unit: {
            color: '#fff',
            width: 20,
            fontFamily: 'ShiShangZhongHeiJianTi',
            fontSize: 12
          },
          per: {
            width: 40,
            fontFamily: 'Barlow',
            fontSize: 13
          }
        }
      }
    },
    tooltip: {
      trigger: 'item',
      confine: true,
      formatter: function formatter(params) {
        return params.name ? "".concat(params.marker).concat(params.name, ": ").concat(params.value).concat(unit) : null;
      },
      backgroundColor: 'rgba(0,0,0,0.4)',
      borderColor: 'transparent',
      textStyle: {
        color: '#fff',
        fontSize: '14px'
      }
    },
    series: [
    // 主要展示层的
    {
      radius: ['60%', '78%'],
      center: ['25%', '50%'],
      type: 'pie',
      itemStyle: {
        normal: {
          color: function color(params) {
            return colorList[params.dataIndex % colorList.length];
          }
        }
      },
      labelLine: {
        normal: {
          show: false
        },
        emphasis: {
          show: false
        }
      },
      label: {
        show: false
      },
      data: showData
    }]
  };
  var bgStyle = {
    width: height * 0.88,
    height: height * 0.88,
    left: width * 0.25 - height * 0.88 / 2,
    top: height * 0.5 - height * 0.88 / 2
  };
  return /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({
    className: classNames('co-chart-pie')
  }, otherProps), {}, {
    children: [/*#__PURE__*/_jsx(Chart, _objectSpread({
      className: classNames('co-pie-pieContnet', "pieChart-".concat(flag)),
      options: pieOptions
    }, otherProps)), /*#__PURE__*/_jsxs("div", {
      className: classNames('co-pie-inner'),
      style: bgStyle,
      children: [/*#__PURE__*/_jsx("div", {
        className: classNames('co-pie-bg')
      }), showSum && /*#__PURE__*/_jsxs("div", {
        className: classNames('co-pie-summaryBox'),
        children: [/*#__PURE__*/_jsx("div", {
          className: classNames("co-pie-summaryNum num-".concat(sumTheme)),
          children: summaryData
        }), /*#__PURE__*/_jsxs("div", {
          className: classNames('co-pie-summaryText'),
          children: ["\u603B\u6570(", unit, ")"]
        })]
      })]
    })]
  }));
}
