import { PieChart } from '@vtx/co';
import { jsx as _jsx } from "react/jsx-runtime";
import { jsxs as _jsxs } from "react/jsx-runtime";
import { Fragment as _Fragment } from "react/jsx-runtime";
export default function () {
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx("div", {
      style: {
        width: '440px',
        height: '192px',
        background: 'rgba(26, 33, 42, 0.7)'
      },
      children: /*#__PURE__*/_jsx(PieChart, {
        data: [{
          name: '异常离线',
          value: 120
        }, {
          name: '脱岗',
          value: 132
        }, {
          name: '违规滞留',
          value: 101
        }, {
          name: '早退迟到',
          value: 134
        }, {
          name: '未打卡',
          value: 134
        }],
        unit: "\u4EBA"
      })
    }), /*#__PURE__*/_jsxs("div", {
      style: {
        width: '440px',
        height: '192px',
        background: 'rgba(26, 33, 42, 0.7)',
        position: 'relative'
      },
      children: [/*#__PURE__*/_jsx("div", {
        style: {
          width: '200px',
          height: '60px',
          background: '#f00',
          position: 'absolute',
          top: '20px',
          right: '20px'
        },
        children: "\u5176\u4ED6\u6C47\u603B\u5185\u5BB9"
      }), /*#__PURE__*/_jsx(PieChart, {
        data: [{
          name: '待派发',
          value: 120
        }, {
          name: '待处理',
          value: 132
        }, {
          name: '已完结',
          value: 101
        }],
        unit: "\u6B21",
        legendTop: "90",
        sumTheme: "red"
      })]
    })]
  });
}