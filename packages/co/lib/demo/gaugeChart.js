import { GaugeChart } from '@vtx/co';
import { jsx as _jsx } from "react/jsx-runtime";
export default function () {
  return /*#__PURE__*/_jsx("div", {
    style: {
      width: '400px',
      height: '200px',
      background: 'rgba(26, 33, 42, 0.7)'
    },
    children: /*#__PURE__*/_jsx(GaugeChart, {
      value: 50,
      unit: "%",
      label: "\u5B8C\u6210\u7387"
    })
  });
}