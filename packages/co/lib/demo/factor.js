import { Factor, FactorLabel, FactorCylinder, FactorLine, FactorLineSimple, FactorComplex, FactorDot, FactorBall, FactorProgress, FactorLineProgress, FactorDouble, FactorRect, FactorCircle } from '@vtx/co';
import { Flex } from '@vtx/ui';
import { jsx as _jsx } from "react/jsx-runtime";
import { jsxs as _jsxs } from "react/jsx-runtime";
export default function (props) {
  return /*#__PURE__*/_jsxs("div", {
    style: {
      background: 'rgba(26, 33, 42, 0.7)',
      padding: 10
    },
    children: [/*#__PURE__*/_jsx("h2", {
      children: "Factor \u6307\u6807"
    }), /*#__PURE__*/_jsxs(Flex, {
      children: [/*#__PURE__*/_jsx(Factor, {
        value: 526,
        unit: "\u8F86",
        style: {
          marginRight: 20
        }
      }), /*#__PURE__*/_jsx(Factor, {
        value: 526,
        unit: "\u8F86",
        theme: "red"
      })]
    }), /*#__PURE__*/_jsx("h2", {
      children: "FactorLabel \u6307\u6807\uFF08\u5E26\u6587\u5B57\uFF09"
    }), /*#__PURE__*/_jsxs(Flex, {
      children: [/*#__PURE__*/_jsx(FactorLabel, {
        label: "\u73AF\u536B\u8F66\u8F86",
        value: 1528,
        unit: "\u8F86",
        style: {
          marginRight: 20
        }
      }), /*#__PURE__*/_jsx(FactorLabel, {
        label: /*#__PURE__*/_jsx("span", {
          style: {
            color: '#099FFA'
          },
          children: "text\u4F20\u5165dom"
        }),
        value: 870,
        unit: "\u4E2A",
        theme: "green",
        style: {
          marginRight: 20
        }
      }), /*#__PURE__*/_jsx(FactorLabel, {
        label: "\u73AF\u536B\u4EBA\u5458",
        value: 170,
        unit: "\u4EBA",
        theme: "orange",
        textStyle: {
          color: '#099FFA'
        }
      })]
    }), /*#__PURE__*/_jsx("h2", {
      children: "FactorCylinder \u6307\u6807\uFF08\u5706\u67F1\uFF09"
    }), /*#__PURE__*/_jsxs(Flex, {
      children: [/*#__PURE__*/_jsx(FactorCylinder, {
        icon: "hwcl",
        label: "\u73AF\u536B\u8F66\u8F86",
        value: 1528,
        unit: "\u8F86",
        style: {
          marginRight: 20
        }
      }), /*#__PURE__*/_jsx(FactorCylinder, {
        iconSrc: require("./assets/jxbjcd.png"),
        label: "\u73AF\u536B\u4EBA\u5458",
        value: 1528,
        unit: "\u4EBA",
        theme: "yellow",
        style: {
          marginRight: 20
        }
      }), /*#__PURE__*/_jsx(FactorCylinder, {
        label: "\u73AF\u536B\u4EBA\u5458",
        value: 1528,
        unit: "\u4EBA",
        theme: "red",
        iconDom: /*#__PURE__*/_jsx("img", {
          src: require("./assets/jxbjcd.png")
          // style={{ marginBottom: 20 }}
        })
      })]
    }), /*#__PURE__*/_jsx("h2", {
      children: "FactorLine \u6307\u6807\uFF08\u6A2A\u5411\uFF09"
    }), /*#__PURE__*/_jsx(FactorLine, {
      icon: "czfh",
      label: "\u5783\u573E\u603B\u8FDB\u573A\u91CF",
      value: 350.06,
      unit: "\u5428",
      textStyle: {
        color: '#099FFA'
      },
      style: {
        width: 350,
        marginBottom: 20
      }
    }), /*#__PURE__*/_jsx(FactorLine, {
      iconSrc: require("./assets/jxbjcd.png"),
      label: "\u5783\u573E\u603B\u8FDB\u573A\u91CF",
      value: 350.06,
      unit: "\u5428",
      theme: "green",
      style: {
        width: 350
      }
    }), /*#__PURE__*/_jsx("h2", {
      children: "FactorLineSimple \u6307\u6807\uFF08\u6A2A\u5411\u65E0\u56FE\u6807\uFF09"
    }), /*#__PURE__*/_jsx(FactorLineSimple, {
      label: "\u8BA1\u5212\u4F5C\u4E1A\u91CC\u7A0B",
      value: 350.06,
      unit: "km",
      style: {
        marginBottom: 10,
        width: 250
      }
    }), /*#__PURE__*/_jsx(FactorLineSimple, {
      label: "\u6838\u7B97\u4F5C\u4E1A\u91CC\u7A0B",
      value: 350.06,
      unit: "km",
      theme: "green",
      style: {
        marginBottom: 10,
        width: 250
      }
    }), /*#__PURE__*/_jsx(FactorLineSimple, {
      label: "\u6838\u7B97\u4F5C\u4E1A\u901F\u5EA6",
      value: 350.06,
      unit: "km",
      bgShow: false,
      theme: "green",
      style: {
        marginBottom: 10,
        width: 250
      }
    }), /*#__PURE__*/_jsx("h2", {
      children: "FactorComplex\u6307\u6807\uFF08\u590D\u6742\uFF09"
    }), /*#__PURE__*/_jsx(FactorComplex, {
      icon: "bjld",
      label: "\u673A\u68B0\u4FDD\u6D01\u8DEF\u6BB5",
      value: 350,
      unit: "\u6761",
      style: {
        width: 200,
        marginBottom: 10
      }
    }), /*#__PURE__*/_jsx(FactorComplex, {
      label: "\u673A\u68B0\u4FDD\u6D01\u957F\u5EA6",
      value: 350,
      unit: "km",
      theme: "green",
      style: {
        width: 200
      },
      iconDom: /*#__PURE__*/_jsx("img", {
        src: require("./assets/jxbjcd.png")
      })
    }), /*#__PURE__*/_jsx("h2", {
      children: "FactorDot \u6307\u6807\uFF08\u539F\u70B9\uFF09"
    }), /*#__PURE__*/_jsxs(Flex, {
      children: [/*#__PURE__*/_jsx(FactorDot, {
        label: "\u52A0\u6C34\u70B9",
        value: 2,
        unit: "\u4E2A",
        style: {
          marginRight: 20
        }
      }), /*#__PURE__*/_jsx(FactorDot, {
        label: "\u4E2D\u8F6C\u7AD9",
        value: 2,
        unit: "\u4E2A",
        theme: "yellow"
      })]
    }), /*#__PURE__*/_jsx("h2", {
      children: "FactorBall \u6307\u6807\uFF08\u6CE2\u7EB9\uFF09"
    }), /*#__PURE__*/_jsxs(Flex, {
      children: [/*#__PURE__*/_jsx(FactorBall, {
        icon: "gdd",
        label: "\u56FA\u5B9A\u70B9\u4F4D",
        value: 2,
        unit: "\u4E2A",
        style: {
          marginRight: 20
        }
      }), /*#__PURE__*/_jsx(FactorBall, {
        icon: "gdd",
        label: "\u8F66\u8F7D\u89C6\u9891",
        value: 2,
        unit: "\u4E2A",
        theme: "green"
      })]
    }), /*#__PURE__*/_jsx("h2", {
      children: "FactorProgress \u6307\u6807\uFF08\u8FDB\u5EA6\uFF09"
    }), /*#__PURE__*/_jsxs(Flex, {
      children: [/*#__PURE__*/_jsx(FactorProgress, {
        icon: "gdd",
        label: "\u5728\u7EBF",
        value: 2,
        rate: 40,
        unit: "\u4E2A",
        theme: "green",
        style: {
          marginRight: 20
        }
      }), /*#__PURE__*/_jsx(FactorProgress, {
        icon: "gdd",
        label: "\u79BB\u7EBF",
        value: 2,
        rate: 60,
        unit: "\u4E2A",
        theme: "yellow"
      })]
    }), /*#__PURE__*/_jsx("h2", {
      children: "FactorLineProgress \u6307\u6807\uFF08\u8FDB\u5EA6\u884C\uFF09"
    }), /*#__PURE__*/_jsx(FactorLineProgress, {
      icon: "gdd",
      label: "\u5728\u7EBF\u7387",
      value: 2,
      rate: 40,
      unit: "%",
      theme: "green",
      style: {
        width: 300
      }
    }), /*#__PURE__*/_jsx(FactorLineProgress, {
      label: "\u5728\u7EBF\u7387",
      value: 2,
      rate: 40,
      unit: "%",
      style: {
        width: 300
      }
    }), /*#__PURE__*/_jsx("h2", {
      children: "FactorDouble \u6307\u6807\uFF08\u4E24\u4EFD\u503C\uFF09"
    }), /*#__PURE__*/_jsx(FactorDouble, {
      icon: "sjd",
      label: "\u5B8C\u6210",
      labelTotal: "\u8BA1\u5212\u6536\u96C6\u70B9\u6570\u91CF",
      value: 200,
      valueTotal: 400,
      unit: "\u4E2A",
      style: {
        width: 300
      }
    }), /*#__PURE__*/_jsx(FactorDouble, {
      icon: "sjd",
      label: "\u5B8C\u6210",
      labelTotal: "\u8BA1\u5212\u6536\u96C6\u70B9\u6570\u91CF",
      value: 200,
      valueTotal: 400,
      unit: "\u4E2A",
      theme: "green",
      style: {
        width: 300
      }
    }), /*#__PURE__*/_jsx("h2", {
      children: "FactorRect \u6307\u6807\uFF08\u77E9\u5F62\uFF09"
    }), /*#__PURE__*/_jsx(FactorRect, {
      icon: "sjd",
      label: "\u4ECA\u65E5\u6392\u73ED",
      value: 200,
      unit: "\u4EBA",
      style: {
        width: 300
      }
    }), /*#__PURE__*/_jsx(FactorRect, {
      icon: "sjd",
      label: "\u4ECA\u65E5\u51FA\u52E4",
      value: 200,
      unit: "\u4EBA",
      theme: "green",
      style: {
        width: 300
      }
    }), /*#__PURE__*/_jsx("h2", {
      children: "FactorCircle \u6307\u6807\uFF08\u5706\u5F62\uFF09"
    }), /*#__PURE__*/_jsx(FactorCircle, {
      label: "\u5F53\u524D\u5728\u7EBF",
      value: 200,
      unit: "\u4EBA"
    }), /*#__PURE__*/_jsx(FactorCircle, {
      label: "\u62A5\u8B66\u72B6\u6001",
      value: 200,
      unit: "\u4EBA",
      theme: "green"
    }), /*#__PURE__*/_jsx(FactorCircle, {
      label: "\u62A5\u8B66\u72B6\u6001",
      value: 200,
      unit: "\u4EBA",
      bgClass: "bj",
      theme: "red"
    })]
  });
}