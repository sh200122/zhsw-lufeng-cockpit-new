function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["icon", "iconSrc", "iconDom", "label", "labelTotal", "value", "valueTotal", "theme", "className", "unit", "leftIconStyle", "textStyle"];
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : String(i); }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }
function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }
import React from 'react';
import Factor from "../factor";
import { Icon, Text } from '@vtx/ui';
import classNames from 'classnames';
import "./style";
import { jsx as _jsx } from "react/jsx-runtime";
import { jsxs as _jsxs } from "react/jsx-runtime";
var prefix = 'co-factor-double';
export default function (props) {
  var _props$icon = props.icon,
    icon = _props$icon === void 0 ? '' : _props$icon,
    _props$iconSrc = props.iconSrc,
    iconSrc = _props$iconSrc === void 0 ? '' : _props$iconSrc,
    _props$iconDom = props.iconDom,
    iconDom = _props$iconDom === void 0 ? null : _props$iconDom,
    label = props.label,
    labelTotal = props.labelTotal,
    value = props.value,
    valueTotal = props.valueTotal,
    theme = props.theme,
    className = props.className,
    unit = props.unit,
    _props$leftIconStyle = props.leftIconStyle,
    leftIconStyle = _props$leftIconStyle === void 0 ? {} : _props$leftIconStyle,
    _props$textStyle = props.textStyle,
    textStyle = _props$textStyle === void 0 ? {} : _props$textStyle,
    otherProps = _objectWithoutProperties(props, _excluded);
  return /*#__PURE__*/_jsxs("div", _objectSpread(_objectSpread({
    className: classNames(prefix, "".concat(theme), className)
  }, otherProps), {}, {
    children: [/*#__PURE__*/_jsxs("div", {
      className: classNames("".concat(prefix, "-left")),
      style: _objectSpread({}, leftIconStyle),
      children: [/*#__PURE__*/_jsx("img", {
        src: require("./assets/leftIconBg.png"),
        className: classNames("".concat(prefix, "-left-bg"))
      }), /*#__PURE__*/_jsx("div", {
        className: classNames("".concat(prefix, "-left-icon")),
        children: iconDom ? iconDom : iconSrc ? /*#__PURE__*/_jsx(Icon, {
          src: iconSrc,
          width: 50,
          height: 50
        }) : /*#__PURE__*/_jsx(Icon, {
          icon: icon,
          width: 50,
          height: 50
        })
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: classNames("".concat(prefix, "-right")),
      children: [/*#__PURE__*/_jsx(Text, {
        text: "".concat(label, " / ").concat(labelTotal),
        style: _objectSpread({}, textStyle)
      }), /*#__PURE__*/_jsxs("div", {
        className: classNames("".concat(prefix, "-right-bottom")),
        children: [/*#__PURE__*/_jsx(Factor, {
          label: label,
          value: value
        }), /*#__PURE__*/_jsx(Factor, {
          label: label,
          value: "/ ".concat(valueTotal),
          unit: unit
        })]
      })]
    })]
  }));
}