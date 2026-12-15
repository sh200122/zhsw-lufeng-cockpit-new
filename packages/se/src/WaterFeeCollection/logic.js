var _excluded = ["startTime", "endTime", "trendMonths"];
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }
function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }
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
import dayjs from 'dayjs';
export var WATER_FEE_COLLECTION_TAB_ITEMS = [{
  key: 'waterTrend',
  label: '水费趋势'
}, {
  key: 'paymentChannel',
  label: '缴费渠道'
}];
export var WATER_FEE_COLLECTION_ACTIVE_TAB = 'waterTrend';
export var WATER_FEE_COLLECTION_PAYMENT_CHANNEL_TAB = 'paymentChannel';
export var WATER_FEE_COLLECTION_PAYMENT_CHANNEL_COLORS = ['#249af8', '#1fc678', '#ffb737', '#fd8d52', '#b67cff', '#31d0c6', '#ff6fae', '#ffe066'];
var DEFAULT_PAYMENT_CHANNEL_TREND = [{
  name: '2025-07',
  label: '7',
  channels: [{
    name: '柜台',
    value: 66
  }, {
    name: '第三方代收',
    value: 47
  }, {
    name: '预存',
    value: 80
  }]
}, {
  name: '2025-08',
  label: '8',
  channels: [{
    name: '柜台',
    value: 39
  }, {
    name: '第三方代收',
    value: 86
  }, {
    name: '预存',
    value: 51
  }]
}, {
  name: '2025-09',
  label: '9',
  channels: [{
    name: '柜台',
    value: 39
  }, {
    name: '第三方代收',
    value: 86
  }, {
    name: '预存',
    value: 51
  }]
}, {
  name: '2025-10',
  label: '10',
  channels: [{
    name: '柜台',
    value: 59
  }, {
    name: '第三方代收',
    value: 45
  }, {
    name: '预存',
    value: 24
  }]
}, {
  name: '2025-11',
  label: '11',
  channels: [{
    name: '柜台',
    value: 74
  }, {
    name: '第三方代收',
    value: 32
  }, {
    name: '预存',
    value: 62
  }]
}, {
  name: '2025-12',
  label: '12',
  channels: [{
    name: '柜台',
    value: 91
  }, {
    name: '第三方代收',
    value: 59
  }, {
    name: '预存',
    value: 42
  }]
}, {
  name: '2026-01',
  label: '1',
  channels: [{
    name: '柜台',
    value: 66
  }, {
    name: '第三方代收',
    value: 20
  }, {
    name: '预存',
    value: 57
  }]
}, {
  name: '2026-02',
  label: '2',
  channels: [{
    name: '柜台',
    value: 66
  }, {
    name: '第三方代收',
    value: 45
  }, {
    name: '预存',
    value: 33
  }]
}, {
  name: '2026-03',
  label: '3',
  channels: [{
    name: '柜台',
    value: 66
  }, {
    name: '第三方代收',
    value: 45
  }, {
    name: '预存',
    value: 33
  }]
}, {
  name: '2026-04',
  label: '4',
  channels: [{
    name: '柜台',
    value: 66
  }, {
    name: '第三方代收',
    value: 45
  }, {
    name: '预存',
    value: 33
  }]
}, {
  name: '2026-05',
  label: '5',
  channels: [{
    name: '柜台',
    value: 66
  }, {
    name: '第三方代收',
    value: 45
  }, {
    name: '预存',
    value: 33
  }]
}, {
  name: '2026-06',
  label: '6',
  channels: [{
    name: '柜台',
    value: 66
  }, {
    name: '第三方代收',
    value: 45
  }, {
    name: '预存',
    value: 33
  }]
}];
export var WATER_FEE_COLLECTION_MODEL = {
  title: '水费回收',
  dateRangeText: '2025-06 ~2026-06',
  metrics: [{
    key: 'lastMonth',
    theme: 'cyan',
    value: 75.6,
    label: '上月水费回收率',
    compares: [{
      key: 'mom',
      label: '环比',
      value: 0.2,
      trend: 'up'
    }, {
      key: 'yoy',
      label: '同比',
      value: 0.2,
      trend: 'up'
    }]
  }, {
    key: 'lastYear',
    theme: 'green',
    value: 95.6,
    label: '上年水费回收率',
    compares: [{
      key: 'yoy',
      label: '同比',
      value: 0.2,
      trend: 'up'
    }]
  }],
  chartData: [{
    name: '2025-06',
    receivable: 44,
    actual: 22,
    rate: 35
  }, {
    name: '2025-08',
    receivable: 32,
    actual: 24,
    rate: 53
  }, {
    name: '2025-10',
    receivable: 37,
    actual: 21,
    rate: 42
  }, {
    name: '2025-12',
    receivable: 24,
    actual: 13,
    rate: 36
  }, {
    name: '2026-02',
    receivable: 53,
    actual: 27,
    rate: 57
  }, {
    name: '2026-04',
    receivable: 35,
    actual: 18,
    rate: 33
  }, {
    name: '2026-06',
    receivable: 35,
    actual: 19,
    rate: 46
  }],
  paymentChannels: [{
    key: 'counter',
    name: '柜台',
    value: 113,
    percent: 26.5,
    color: '#21a8ff'
  }, {
    key: 'agency',
    name: '第三方代收',
    value: 113,
    percent: 26.5,
    color: '#18ef77'
  }, {
    key: 'prestore',
    name: '预存',
    value: 113,
    percent: 26.5,
    color: '#f4a62b'
  }],
  paymentChannelTrend: DEFAULT_PAYMENT_CHANNEL_TREND,
  paymentChannelUnit: '个',
  paymentChannelTotalLabel: '总数',
  paymentChannelTotal: 20029,
  insight: {
    prefix: '近12个月水费平均回收率为',
    averageRate: '82.2%',
    highestLabel: '，最高 ',
    highestRate: '82.2%',
    lowestLabel: '，最低 ',
    lowestRate: '82.2%',
    suffix: '。建议推广多元化缴费方式：接入微信、支付宝、银行代扣、自助终端等，针对老年群体保留柜台现金支付的同时，提供网格员上门扫码服务。'
  }
};
export function getDefaultWaterFeeCollectionRange() {
  var end = dayjs().subtract(1, 'month').startOf('month');
  return [end.subtract(11, 'month'), end];
}
export function buildWaterFeeCollectionRequestParams(rangeValue) {
  var extraParams = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var _ref = Array.isArray(rangeValue) && rangeValue.length === 2 ? rangeValue : getDefaultWaterFeeCollectionRange(),
    _ref2 = _slicedToArray(_ref, 2),
    start = _ref2[0],
    end = _ref2[1];
  var startDay = dayjs.isDayjs(start) ? start.startOf('month') : dayjs(start).startOf('month');
  var endDay = dayjs.isDayjs(end) ? end.endOf('month') : dayjs(end).endOf('month');
  var safeStart = startDay.isValid() ? startDay : getDefaultWaterFeeCollectionRange()[0];
  var safeEnd = endDay.isValid() ? endDay : getDefaultWaterFeeCollectionRange()[1].endOf('month');
  var trendMonths = Math.max(safeEnd.startOf('month').diff(safeStart.startOf('month'), 'month') + 1, 1);
  return _objectSpread(_objectSpread({}, extraParams), {}, {
    startTime: safeStart.format('YYYY-MM-DD HH:mm:ss'),
    endTime: safeEnd.format('YYYY-MM-DD HH:mm:ss'),
    trendMonths: trendMonths
  });
}
export function buildWaterFeeCollectionBoardRequestParams() {
  var extraParams = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var _ref3 = extraParams || {},
    startTime = _ref3.startTime,
    endTime = _ref3.endTime,
    trendMonths = _ref3.trendMonths,
    rest = _objectWithoutProperties(_ref3, _excluded);
  return _objectSpread({}, rest);
}
export function buildWaterFeeCollectionSectionRequestKey(rangeValue) {
  var extraParams = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var params = buildWaterFeeCollectionRequestParams(rangeValue, extraParams);
  var scopeParams = buildWaterFeeCollectionBoardRequestParams(extraParams);
  return JSON.stringify(_objectSpread(_objectSpread({}, scopeParams), {}, {
    startTime: params.startTime,
    endTime: params.endTime,
    trendMonths: params.trendMonths
  }));
}
function toNumber(value) {
  var fallback = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  var next = Number(value);
  return Number.isFinite(next) ? next : fallback;
}
function getAxisStepBase(value) {
  if (value <= 1) {
    return 1;
  }
  if (value <= 2) {
    return 2;
  }
  if (value <= 2.5) {
    return 2.5;
  }
  if (value <= 5) {
    return 5;
  }
  return 10;
}
function toRateText(value) {
  var fallback = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '0.0%';
  var next = Number(value);
  return Number.isFinite(next) ? "".concat(next.toFixed(1), "%") : fallback;
}
function normalizeCompare(key, label, value) {
  var next = Number(value);
  var safeValue = Number.isFinite(next) ? Math.abs(next) : 0;
  return {
    key: key,
    label: label,
    value: safeValue,
    trend: next < 0 ? 'down' : 'up'
  };
}
function normalizeMetric(metric, fallbackMetric, theme) {
  if (!metric) {
    return _objectSpread(_objectSpread({}, fallbackMetric), {}, {
      theme: theme
    });
  }
  var compares = [];
  if (metric.mom !== undefined && metric.mom !== null) {
    compares.push(normalizeCompare('mom', '环比', metric.mom));
  }
  if (metric.yoy !== undefined && metric.yoy !== null) {
    compares.push(normalizeCompare('yoy', '同比', metric.yoy));
  }
  return {
    key: metric.key || fallbackMetric.key,
    theme: theme,
    value: toNumber(metric.value, fallbackMetric.value),
    label: metric.label || fallbackMetric.label,
    compares: compares
  };
}
function normalizePaymentChannel(item, fallbackItem, index) {
  var _fallbackItem$value, _item$percent, _fallbackItem$percent;
  if (!item) {
    return fallbackItem;
  }
  var channelName = item.name || (fallbackItem === null || fallbackItem === void 0 ? void 0 : fallbackItem.name) || "\u6E20\u9053".concat(index + 1);
  return {
    key: item.key || (fallbackItem === null || fallbackItem === void 0 ? void 0 : fallbackItem.key) || "channel-".concat(index),
    name: channelName,
    value: toNumber(item.value, (_fallbackItem$value = fallbackItem === null || fallbackItem === void 0 ? void 0 : fallbackItem.value) !== null && _fallbackItem$value !== void 0 ? _fallbackItem$value : 0),
    percent: toNumber((_item$percent = item.percent) !== null && _item$percent !== void 0 ? _item$percent : item.rate, (_fallbackItem$percent = fallbackItem === null || fallbackItem === void 0 ? void 0 : fallbackItem.percent) !== null && _fallbackItem$percent !== void 0 ? _fallbackItem$percent : 0),
    color: item.color || (fallbackItem === null || fallbackItem === void 0 ? void 0 : fallbackItem.color) || WATER_FEE_COLLECTION_PAYMENT_CHANNEL_COLORS[index % WATER_FEE_COLLECTION_PAYMENT_CHANNEL_COLORS.length]
  };
}
function buildLegacyPaymentChannelTrendValues(item) {
  var _item$counter, _item$counterValue, _item$agency, _item$agencyValue, _item$prestore, _item$prestoreValue;
  return [{
    name: '柜台',
    value: toNumber((_item$counter = item === null || item === void 0 ? void 0 : item.counter) !== null && _item$counter !== void 0 ? _item$counter : item === null || item === void 0 ? void 0 : item.counterValue)
  }, {
    name: '第三方代收',
    value: toNumber((_item$agency = item === null || item === void 0 ? void 0 : item.agency) !== null && _item$agency !== void 0 ? _item$agency : item === null || item === void 0 ? void 0 : item.agencyValue)
  }, {
    name: '预存',
    value: toNumber((_item$prestore = item === null || item === void 0 ? void 0 : item.prestore) !== null && _item$prestore !== void 0 ? _item$prestore : item === null || item === void 0 ? void 0 : item.prestoreValue)
  }];
}
function buildPaymentChannelDefinitions(board) {
  var trendSource = (board === null || board === void 0 ? void 0 : board.paymentChannelTrend) || (board === null || board === void 0 ? void 0 : board.paymentChannelMonthlyData) || (board === null || board === void 0 ? void 0 : board.channelTrend);
  var source = Array.isArray(board === null || board === void 0 ? void 0 : board.paymentChannels) && board.paymentChannels.length ? board.paymentChannels : Array.isArray(trendSource) && trendSource.length ? trendSource.reduce(function (acc, item) {
    var values = Array.isArray(item === null || item === void 0 ? void 0 : item.channels) && item.channels.length ? item.channels : buildLegacyPaymentChannelTrendValues(item);
    values.forEach(function (channel) {
      if (!channel || !channel.name) {
        return;
      }
      var matched = acc.find(function (entry) {
        return entry.name === channel.name;
      });
      if (matched) {
        matched.value += toNumber(channel.value);
      } else {
        acc.push({
          name: channel.name,
          value: toNumber(channel.value)
        });
      }
    });
    return acc;
  }, []) : WATER_FEE_COLLECTION_MODEL.paymentChannels;
  return source.map(function (item, index) {
    return normalizePaymentChannel(item, WATER_FEE_COLLECTION_MODEL.paymentChannels[index], index);
  });
}
function normalizePaymentChannelTrendItem(item, fallbackItem, index, paymentChannels) {
  var safeFallback = fallbackItem || DEFAULT_PAYMENT_CHANNEL_TREND[index] || {};
  var resolvedName = (item === null || item === void 0 ? void 0 : item.month) || (item === null || item === void 0 ? void 0 : item.name) || safeFallback.name || "2026-".concat(String(index + 1).padStart(2, '0'));
  var labelMonth = dayjs("".concat(resolvedName, "-01"));
  var sourceChannels = Array.isArray(item === null || item === void 0 ? void 0 : item.channels) && item.channels.length ? item.channels : buildLegacyPaymentChannelTrendValues(item);
  var fallbackChannels = Array.isArray(safeFallback.channels) && safeFallback.channels.length ? safeFallback.channels : buildLegacyPaymentChannelTrendValues(safeFallback);
  var channelDefinitions = Array.isArray(paymentChannels) && paymentChannels.length ? paymentChannels : WATER_FEE_COLLECTION_MODEL.paymentChannels;
  return {
    name: resolvedName,
    label: (item === null || item === void 0 ? void 0 : item.label) || safeFallback.label || (labelMonth.isValid() ? labelMonth.format('M') : String(index + 1)),
    channels: channelDefinitions.map(function (channel, channelIndex) {
      var matchedSource = sourceChannels.find(function (entry) {
        return (entry === null || entry === void 0 ? void 0 : entry.name) === channel.name || (entry === null || entry === void 0 ? void 0 : entry.key) === channel.key;
      });
      var matchedFallback = fallbackChannels.find(function (entry) {
        return (entry === null || entry === void 0 ? void 0 : entry.name) === channel.name || (entry === null || entry === void 0 ? void 0 : entry.key) === channel.key;
      });
      return {
        key: channel.key || "channel-".concat(channelIndex),
        name: channel.name,
        color: channel.color || WATER_FEE_COLLECTION_PAYMENT_CHANNEL_COLORS[channelIndex % WATER_FEE_COLLECTION_PAYMENT_CHANNEL_COLORS.length],
        value: toNumber(matchedSource === null || matchedSource === void 0 ? void 0 : matchedSource.value, toNumber(matchedFallback === null || matchedFallback === void 0 ? void 0 : matchedFallback.value))
      };
    })
  };
}
export function normalizeWaterFeeCollectionModel() {
  var board = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  if (!board || _typeof(board) !== 'object') {
    return WATER_FEE_COLLECTION_MODEL;
  }
  var fallbackMetrics = WATER_FEE_COLLECTION_MODEL.metrics;
  var trend = Array.isArray(board.trend) ? board.trend : [];
  var insight = board.insight || {};
  var monthCount = trend.length || 12;
  var paymentChannels = buildPaymentChannelDefinitions(board);
  var paymentChannelTrendSource = board.paymentChannelTrend || board.paymentChannelMonthlyData || board.channelTrend;
  return {
    title: board.title || WATER_FEE_COLLECTION_MODEL.title,
    dateRangeText: board.dateRangeText || WATER_FEE_COLLECTION_MODEL.dateRangeText,
    metrics: [normalizeMetric(board.lastMonthRate, fallbackMetrics[0], 'cyan'), normalizeMetric(board.lastYearRate, fallbackMetrics[1], 'green')],
    chartData: trend.length ? trend.map(function (item) {
      return {
        name: item.month,
        receivable: toNumber(item.receivable),
        actual: toNumber(item.actual),
        rate: toNumber(item.rate)
      };
    }) : WATER_FEE_COLLECTION_MODEL.chartData,
    paymentChannels: paymentChannels,
    paymentChannelTrend: Array.isArray(paymentChannelTrendSource) && paymentChannelTrendSource.length ? paymentChannelTrendSource.map(function (item, index) {
      return normalizePaymentChannelTrendItem(item, WATER_FEE_COLLECTION_MODEL.paymentChannelTrend[index], index, paymentChannels);
    }) : WATER_FEE_COLLECTION_MODEL.paymentChannelTrend.map(function (item, index) {
      return normalizePaymentChannelTrendItem(item, item, index, paymentChannels);
    }),
    paymentChannelUnit: board.paymentChannelUnit || WATER_FEE_COLLECTION_MODEL.paymentChannelUnit,
    paymentChannelTotalLabel: board.paymentChannelTotalLabel || WATER_FEE_COLLECTION_MODEL.paymentChannelTotalLabel,
    paymentChannelTotal: board.paymentChannelTotal != null ? toNumber(board.paymentChannelTotal) : Array.isArray(board.paymentChannels) && board.paymentChannels.length ? null : WATER_FEE_COLLECTION_MODEL.paymentChannelTotal,
    insight: {
      prefix: "\u8FD1".concat(monthCount, "\u4E2A\u6708\u6C34\u8D39\u5E73\u5747\u56DE\u6536\u7387\u4E3A"),
      averageRate: toRateText(insight.averageRate, WATER_FEE_COLLECTION_MODEL.insight.averageRate),
      highestLabel: "\uFF0C\u6700\u9AD8 ",
      highestRate: toRateText(insight.highestRate, WATER_FEE_COLLECTION_MODEL.insight.highestRate),
      lowestLabel: "\uFF0C\u6700\u4F4E ",
      lowestRate: toRateText(insight.lowestRate, WATER_FEE_COLLECTION_MODEL.insight.lowestRate),
      suffix: "\u3002".concat(insight.suggestion || WATER_FEE_COLLECTION_MODEL.insight.suffix.replace(/^。/, ''))
    }
  };
}
export function getWaterFeeCollectionChartAxis() {
  var chartData = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
  var peak = chartData.reduce(function (max, item) {
    var receivable = toNumber(item === null || item === void 0 ? void 0 : item.receivable);
    var actual = toNumber(item === null || item === void 0 ? void 0 : item.actual);
    return Math.max(max, receivable + actual);
  }, 0);
  if (!peak) {
    return {
      yAxisMax: 100,
      yAxisInterval: 25
    };
  }
  var roughInterval = peak / 4;
  var magnitude = Math.pow(10, Math.floor(Math.log10(roughInterval || 1)));
  var normalized = roughInterval / magnitude;
  var interval = getAxisStepBase(normalized) * magnitude;
  return {
    yAxisMax: interval * 4,
    yAxisInterval: interval
  };
}
export function getWaterFeeCollectionPaymentChannelAxis() {
  var chartData = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
  var peak = chartData.reduce(function (max, item) {
    var channelPeak = Array.isArray(item === null || item === void 0 ? void 0 : item.channels) ? item.channels.reduce(function (channelMax, channel) {
      return Math.max(channelMax, toNumber(channel === null || channel === void 0 ? void 0 : channel.value));
    }, 0) : Math.max(toNumber(item === null || item === void 0 ? void 0 : item.counter), toNumber(item === null || item === void 0 ? void 0 : item.agency), toNumber(item === null || item === void 0 ? void 0 : item.prestore));
    return Math.max(max, channelPeak);
  }, 0);
  if (!peak) {
    return {
      yAxisMax: 100,
      yAxisInterval: 25
    };
  }
  var roughInterval = peak / 4;
  var magnitude = Math.pow(10, Math.floor(Math.log10(roughInterval || 1)));
  var normalized = roughInterval / magnitude;
  var interval = getAxisStepBase(normalized) * magnitude;
  return {
    yAxisMax: interval * 4,
    yAxisInterval: interval
  };
}
function formatRangeText(rangeValue) {
  var _ref4 = Array.isArray(rangeValue) && rangeValue.length === 2 ? rangeValue : getDefaultWaterFeeCollectionRange(),
    _ref5 = _slicedToArray(_ref4, 2),
    start = _ref5[0],
    end = _ref5[1];
  return "".concat(dayjs(start).format('YYYY-MM'), " ~").concat(dayjs(end).format('YYYY-MM'));
}
export function mergeWaterFeeCollectionApiData() {
  var _trendData$trend, _trendData$insight, _paymentChannelData$p, _paymentChannelData$p2, _paymentChannelData$p3, _paymentChannelData$p4, _ref7, _ref8, _paymentChannelData$p5;
  var _ref6 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    boardData = _ref6.boardData,
    trendData = _ref6.trendData,
    paymentChannelData = _ref6.paymentChannelData,
    rangeValue = _ref6.rangeValue;
  return _objectSpread(_objectSpread({}, boardData || {}), {}, {
    dateRangeText: (trendData === null || trendData === void 0 ? void 0 : trendData.dateRangeText) || (paymentChannelData === null || paymentChannelData === void 0 ? void 0 : paymentChannelData.dateRangeText) || (boardData === null || boardData === void 0 ? void 0 : boardData.dateRangeText) || formatRangeText(rangeValue),
    trend: (_trendData$trend = trendData === null || trendData === void 0 ? void 0 : trendData.trend) !== null && _trendData$trend !== void 0 ? _trendData$trend : boardData === null || boardData === void 0 ? void 0 : boardData.trend,
    insight: (_trendData$insight = trendData === null || trendData === void 0 ? void 0 : trendData.insight) !== null && _trendData$insight !== void 0 ? _trendData$insight : boardData === null || boardData === void 0 ? void 0 : boardData.insight,
    paymentChannels: (_paymentChannelData$p = paymentChannelData === null || paymentChannelData === void 0 ? void 0 : paymentChannelData.paymentChannels) !== null && _paymentChannelData$p !== void 0 ? _paymentChannelData$p : boardData === null || boardData === void 0 ? void 0 : boardData.paymentChannels,
    paymentChannelUnit: (_paymentChannelData$p2 = paymentChannelData === null || paymentChannelData === void 0 ? void 0 : paymentChannelData.paymentChannelUnit) !== null && _paymentChannelData$p2 !== void 0 ? _paymentChannelData$p2 : boardData === null || boardData === void 0 ? void 0 : boardData.paymentChannelUnit,
    paymentChannelTotalLabel: (_paymentChannelData$p3 = paymentChannelData === null || paymentChannelData === void 0 ? void 0 : paymentChannelData.paymentChannelTotalLabel) !== null && _paymentChannelData$p3 !== void 0 ? _paymentChannelData$p3 : boardData === null || boardData === void 0 ? void 0 : boardData.paymentChannelTotalLabel,
    paymentChannelTotal: (_paymentChannelData$p4 = paymentChannelData === null || paymentChannelData === void 0 ? void 0 : paymentChannelData.paymentChannelTotal) !== null && _paymentChannelData$p4 !== void 0 ? _paymentChannelData$p4 : boardData === null || boardData === void 0 ? void 0 : boardData.paymentChannelTotal,
    paymentChannelTrend: (_ref7 = (_ref8 = (_paymentChannelData$p5 = paymentChannelData === null || paymentChannelData === void 0 ? void 0 : paymentChannelData.paymentChannelTrend) !== null && _paymentChannelData$p5 !== void 0 ? _paymentChannelData$p5 : boardData === null || boardData === void 0 ? void 0 : boardData.paymentChannelTrend) !== null && _ref8 !== void 0 ? _ref8 : boardData === null || boardData === void 0 ? void 0 : boardData.paymentChannelMonthlyData) !== null && _ref7 !== void 0 ? _ref7 : boardData === null || boardData === void 0 ? void 0 : boardData.channelTrend
  });
}
function buildPreviewInsight(chartData, baseInsight) {
  if (!Array.isArray(chartData) || chartData.length === 0) {
    return baseInsight;
  }
  var rates = chartData.map(function (item) {
    return {
      month: item.name,
      rate: toNumber(item.rate)
    };
  });
  var total = rates.reduce(function (sum, item) {
    return sum + item.rate;
  }, 0);
  var highest = rates.reduce(function (prev, current) {
    return current.rate > prev.rate ? current : prev;
  });
  var lowest = rates.reduce(function (prev, current) {
    return current.rate < prev.rate ? current : prev;
  });
  return {
    prefix: "\u8FD1".concat(rates.length, "\u4E2A\u6708\u6C34\u8D39\u5E73\u5747\u56DE\u6536\u7387\u4E3A"),
    averageRate: "".concat((total / rates.length).toFixed(1), "%"),
    highestLabel: "\uFF0C\u6700\u9AD8 ",
    highestRate: "".concat(highest.rate.toFixed(1), "%"),
    lowestLabel: "\uFF0C\u6700\u4F4E ",
    lowestRate: "".concat(lowest.rate.toFixed(1), "%"),
    suffix: baseInsight.suffix
  };
}
export function getWaterFeeCollectionPreviewModel(rangeValue) {
  var baseModel = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : WATER_FEE_COLLECTION_MODEL;
  var _ref9 = Array.isArray(rangeValue) && rangeValue.length === 2 ? rangeValue : getDefaultWaterFeeCollectionRange(),
    _ref10 = _slicedToArray(_ref9, 2),
    start = _ref10[0],
    end = _ref10[1];
  var startMonth = dayjs(start).startOf('month');
  var endMonth = dayjs(end).startOf('month');
  var filteredChartData = baseModel.chartData.filter(function (item) {
    var month = dayjs("".concat(item.name, "-01")).startOf('month');
    return (month.isAfter(startMonth) || month.isSame(startMonth)) && (month.isBefore(endMonth) || month.isSame(endMonth));
  });
  var chartData = filteredChartData.length ? filteredChartData : baseModel.chartData;
  var filteredPaymentChannelTrend = baseModel.paymentChannelTrend.filter(function (item) {
    var month = dayjs("".concat(item.name, "-01")).startOf('month');
    return (month.isAfter(startMonth) || month.isSame(startMonth)) && (month.isBefore(endMonth) || month.isSame(endMonth));
  });
  var paymentChannelTrend = filteredPaymentChannelTrend.length ? filteredPaymentChannelTrend : baseModel.paymentChannelTrend;
  var totalActual = baseModel.chartData.reduce(function (sum, item) {
    return sum + toNumber(item.actual);
  }, 0);
  var currentActual = chartData.reduce(function (sum, item) {
    return sum + toNumber(item.actual);
  }, 0);
  var ratio = totalActual > 0 ? currentActual / totalActual : 1;
  return _objectSpread(_objectSpread({}, baseModel), {}, {
    dateRangeText: formatRangeText(rangeValue),
    chartData: chartData,
    paymentChannels: baseModel.paymentChannels.map(function (item) {
      return _objectSpread(_objectSpread({}, item), {}, {
        value: Math.max(1, Math.round(toNumber(item.value) * ratio)),
        percent: item.percent
      });
    }),
    paymentChannelTrend: paymentChannelTrend,
    paymentChannelUnit: baseModel.paymentChannelUnit,
    paymentChannelTotalLabel: baseModel.paymentChannelTotalLabel,
    paymentChannelTotal: Math.max(1, Math.round(toNumber(baseModel.paymentChannelTotal) * ratio)),
    insight: buildPreviewInsight(chartData, baseModel.insight)
  });
}
export function getWaterFeeCollectionDateRange(model) {
  var text = model === null || model === void 0 ? void 0 : model.dateRangeText;
  if (typeof text === 'string') {
    var normalized = text.replace(/\s+/g, '');
    var _normalized$split = normalized.split('~'),
      _normalized$split2 = _slicedToArray(_normalized$split, 2),
      startText = _normalized$split2[0],
      endText = _normalized$split2[1];
    if (startText && endText) {
      var start = dayjs("".concat(startText, "-01"));
      var end = dayjs("".concat(endText, "-01"));
      if (start.isValid() && end.isValid()) {
        return [start.startOf('month'), end.startOf('month')];
      }
    }
  }
  return getDefaultWaterFeeCollectionRange();
}
export function getWaterFeeCollectionModel(board) {
  if (board) {
    return normalizeWaterFeeCollectionModel(board);
  }
  return WATER_FEE_COLLECTION_MODEL;
}
