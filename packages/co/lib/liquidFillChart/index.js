function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["data", "title", "unit"];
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
/**
 * 水滴球组件
 * 百分比数值：percent<float>
 */
import React, { useState, useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { Chart } from '@vtx/ui';
import 'echarts-liquidfill';
import "./style";
import classNames from 'classnames';
import { jsx as _jsx } from "react/jsx-runtime";
import { jsxs as _jsxs } from "react/jsx-runtime";
var prefix = 'co-liquid-chart';
export default function (props) {
  var _props$data = props.data,
    data = _props$data === void 0 ? [0] : _props$data,
    title = props.title,
    unit = props.unit,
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
  useEffect(function () {
    var chartDom = document.getElementsByClassName("liquidChart-".concat(flag))[0];
    if (!chartDom) {
      return;
    }
    setWidth(chartDom.offsetWidth);
    setHeight(chartDom.offsetHeight);
  }, []);
  var option = {
    graphic: {
      elements: [{
        type: 'group',
        left: 'center',
        top: '66%',
        children: [{
          type: 'text',
          z: 100,
          left: 'center',
          top: 'top',
          style: {
            fill: 'rgba(255, 255, 255, 1)',
            text: title,
            font: '1vw ShiShangZhongHeiJianTi',
            width: '100'
          }
        }]
      }, {
        type: 'circle',
        shape: {
          cx: '50%',
          // 圆心x坐标（相对于容器）
          cy: '50%',
          // 圆心y坐标
          r: '85%' // 半径（比波浪球稍大，形成边框效果）
        },
        style: {
          fill: 'none',
          // 内部填充透明
          stroke: '#62BCF6',
          // 边框颜色
          lineWidth: 4,
          // 边框宽度
          // 内阴影效果（通过filter实现）
          shadowBlur: 15,
          shadowColor: 'rgba(30, 136, 229, 0.6)',
          // 阴影颜色（与边框同色系增强效果）
          shadowOffsetX: 0,
          shadowOffsetY: 0
        }
      }]
    },
    series: [{
      type: 'liquidFill',
      radius: '75%',
      center: ['50%', '50%'],
      data: [data, data],
      label: {
        show: true,
        normal: {
          textStyle: {
            color: '#fff',
            insideColor: '#ffffff',
            fontSize: 22,
            fontFamily: 'Barlow',
            fontWeight: 'bold'
          }
        }
      },
      itemStyle: {
        //渐变色设置
        normal: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
            offset: 0,
            color: 'RGBA(0, 231, 253, 1)'
          }, {
            offset: 1,
            color: 'RGBA(0, 145, 213, 1)'
          }])
        }
      },
      backgroundStyle: {
        shadowColor: 'rgba(66, 168, 255, 1)',
        color: 'rgba(15, 46, 80, 0.0)',
        borderColor: 'rgba(66, 168, 255, 1)',
        borderWidth: 0.5,
        shadowBlur: 5,
        shadowOffsetX: 0,
        // 水平偏移（正值向右）
        shadowOffsetY: 0,
        // 垂直偏移（正值向下）
        shadowOpacity: 0.5 // 阴影透明度
      },
      outline: {
        show: false,
        borderDistance: 8,
        itemStyle: {
          borderWidth: 4,
          borderColor: 'rgba(40, 97, 157, 0.5)'
        }
      }
    }]
  };
  var bgStyle = {
    width: height,
    height: height,
    left: width * 0.5 - height / 2,
    top: height * 0.5 - height / 2
  };
  return /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({
    className: classNames(prefix)
  }, otherProps), {}, {
    children: [/*#__PURE__*/_jsx(Chart, {
      option: option,
      className: classNames("".concat(prefix, "-content"), "liquidChart-".concat(flag))
    }), /*#__PURE__*/_jsx("div", {
      className: classNames("".concat(prefix, "-inner")),
      style: bgStyle,
      children: /*#__PURE__*/_jsx("div", {
        className: classNames("".concat(prefix, "-inner-bg"))
      })
    })]
  }));
}
;
