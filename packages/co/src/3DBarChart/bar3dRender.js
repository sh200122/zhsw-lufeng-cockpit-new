import * as echarts from 'echarts';

function hexToRgba(color, alpha = 1) {
  const hexColor = String(color).replace(/^\s*#|\s*$/g, '');
  const normalized =
    hexColor.length === 3 ? hexColor.replace(/(.)/g, '$1$1') : hexColor;
  const r = parseInt(normalized.substr(0, 2), 16);
  const g = parseInt(normalized.substr(2, 2), 16);
  const b = parseInt(normalized.substr(4, 2), 16);

  if (alpha < 0 || alpha > 1) {
    return `rgb(${r}, ${g}, ${b})`;
  }

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function darkenHex(color, ratio = 0.75) {
  const hexColor = String(color).replace(/^\s*#|\s*$/g, '');
  const normalized =
    hexColor.length === 3 ? hexColor.replace(/(.)/g, '$1$1') : hexColor;
  const r = Math.round(parseInt(normalized.substr(0, 2), 16) * ratio);
  const g = Math.round(parseInt(normalized.substr(2, 2), 16) * ratio);
  const b = Math.round(parseInt(normalized.substr(4, 2), 16) * ratio);
  return `rgb(${r}, ${g}, ${b})`;
}

export function render3DBarSegment(params, api, options) {
  const categoryIndex = api.value(0);
  const baseValue = options.baseValue ?? api.value(1);
  const topValue = options.topValue ?? api.value(2);
  const barWidthRatio = options.barWidthRatio ?? 0.28;

  if (topValue <= baseValue) {
    return null;
  }

  const baseCoord = api.coord([categoryIndex, baseValue]);
  const topCoord = api.coord([categoryIndex, topValue]);
  const bandWidth = api.size([1, 0])[0];
  const barWidth = bandWidth * barWidthRatio;
  const half = barWidth / 2;
  const depth = Math.max(3, barWidth * 0.24);
  const bottomExtend = 3;

  const xCenter = baseCoord[0];
  const yBase = baseCoord[1];
  const yTop = topCoord[1];
  const mainColor = options.color;
  const rightColor = options.rightColor || darkenHex(mainColor, 0.72);

  const leftFace = {
    type: 'polygon',
    shape: {
      points: [
        [xCenter - half, yTop],
        [xCenter - half, yBase + bottomExtend],
        [xCenter, yBase + bottomExtend + depth * 0.45],
        [xCenter, yTop + depth * 0.45],
      ],
    },
    style: {
      fill: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: mainColor },
        { offset: 1, color: hexToRgba(mainColor, 0.2) },
      ]),
      opacity: 0.8,
    },
  };

  const rightFace = {
    type: 'polygon',
    shape: {
      points: [
        [xCenter, yTop + depth * 0.45],
        [xCenter, yBase + bottomExtend + depth * 0.45],
        [xCenter + half, yBase + bottomExtend],
        [xCenter + half, yTop],
      ],
    },
    style: {
      fill: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: rightColor },
        { offset: 1, color: hexToRgba(mainColor, 0.15) },
      ]),
      opacity: 0.8,
    },
  };

  const topFace = {
    type: 'polygon',
    shape: {
      points: [
        [xCenter - half, yTop],
        [xCenter, yTop + depth * 0.45],
        [xCenter + half, yTop],
        [xCenter, yTop - depth * 0.35],
      ],
    },
    style: {
      fill: mainColor,
    },
  };

  return {
    type: 'group',
    children: [rightFace, leftFace, topFace],
  };
}
