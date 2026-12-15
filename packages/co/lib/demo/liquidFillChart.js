import { LiquidFillChart } from '@vtx/co';
import { jsx as _jsx } from "react/jsx-runtime";
export default function () {
  return /*#__PURE__*/_jsx("div", {
    style: {
      width: '400px',
      height: '200px',
      background: 'rgba(26, 33, 42, 0.7)'
    },
    children: /*#__PURE__*/_jsx(LiquidFillChart, {
      data: 0.5,
      unit: "%",
      title: "\u5B8C\u6210\u7387"
    })
  });
}