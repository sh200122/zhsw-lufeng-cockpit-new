export function desensitizePhoneNumber(phoneNumber) {
  // 使用正则表达式验证手机号码格式
  const phoneRegex = /^1[3-9]\d{9}$/;
  if (!phoneRegex.test(phoneNumber)) {
    return phoneNumber;
    // throw new Error('无效的手机号码');
  }

  // 截取前三位和后四位，其他部分用*替代
  return phoneNumber.replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2');
}

export function setDogNumber(num, float = 2) {
  if (
    num === null ||
    num === undefined ||
    num === '' ||
    num === 0 ||
    isNaN(num)
  )
    return 0;

  if (String(num).indexOf('.') > 0) {
    let x = String(num).indexOf('.') + 1;
    let y = String(num).length - x;
    if (y > float) {
      return Number(
        (typeof num === 'number' ? num : Number(num)).toFixed(float),
      );
    } else {
      return num;
    }
  } else {
    return num;
  }
}

export function initRem(designWidth = 1920, baseSize) {
  // 分成 10 等份
  // 获取当前屏幕宽度
  const clientWidth = document.documentElement.clientWidth;

  // 计算 rem：屏幕宽度 / 设计稿宽度 * 基准
  // 1920px 屏幕 → 1rem = 192px
  // 3840px 屏幕 → 1rem = 384px（自动放大 2 倍）
  const rem = (clientWidth / designWidth) * baseSize;
  document.documentElement.style.fontSize = rem + 'px';
}

/**
 * 根据屏幕尺寸计算字体大小（函数式）
 * @param {Object} params - 计算参数
 * @param {number} params.refWidth - 参考屏幕宽度（默认1920）
 * @param {number} params.refHeight - 参考屏幕高度（默认720）
 * @param {number} params.refFontSize - 参考字体大小px（默认16）
 * @param {number} params.targetWidth - 目标屏幕宽度
 * @param {number} params.targetHeight - 目标屏幕高度
 * @param {string} params.strategy - 计算策略：'height'|'width'|'diagonal'|'area'（默认'height'）
 * @returns {number} 计算后的字体大小（px，整数）
 */
export const calcFontSize = ({
  refWidth = 1920,
  refHeight = 720,
  refFontSize = 16,
  targetWidth,
  targetHeight,
  strategy = 'width',
}) => {
  // 计算各种比例
  const ratios = {
    height: targetHeight / refHeight,
    width: targetWidth / refWidth,
    diagonal:
      Math.sqrt(targetWidth ** 2 + targetHeight ** 2) /
      Math.sqrt(refWidth ** 2 + refHeight ** 2),
    area: Math.sqrt((targetWidth * targetHeight) / (refWidth * refHeight)),
  };
  // 返回整数px
  return Math.round(refFontSize * (ratios[strategy] || ratios.height));
};

/**
 * 转换为rem单位
 * @param {number} px - px数值
 * @param {number} base - 基准字体大小（默认16）
 * @returns {number} rem值（保留3位小数）
 */
export const pxToRem = (px, base = 16) => parseFloat((px / base).toFixed(3));

export const getSizeFromPx = ({ targetWidth, targetHeight, refFontSize }) => {
  const px = calcFontSize({
    targetWidth,
    targetHeight,
    refFontSize,
  });

  return px;
};
/**
 * 组合方法：计算并返回 px 和 rem
 * @param {Object} params - 同 calcFontSize
 * @returns {Object} { px, rem }
 */
export const getFontSize = (params) => {
  const px = calcFontSize(params);
  return {
    px,
    rem: pxToRem(px)
  };
};

// ==================== 使用示例 ====================

// 示例1：基础用法（1920×1080/16px → 4096×2160）
// const size1 = calcFontSize({
//   targetWidth: 4096,
//   targetHeight: 2160
// });
// console.log(size1); // 32

// 示例2：完整参数，使用不同策略
// const size2 = calcFontSize({
//   refWidth: 1920,
//   refHeight: 1080,
//   refFontSize: 16,
//   targetWidth: 4096,
//   targetHeight: 2160,
//   strategy: 'diagonal'  // 'height' | 'width' | 'diagonal' | 'area'
// });
// console.log(size2); // 34

// 示例3：获取 px + rem
// const size3 = getFontSize({
//   targetWidth: 2560,
//   targetHeight: 1440,
//   strategy: 'height'
// });
// console.log(size3); // { px: 21, rem: 1.313 }

// // 示例4：自定义基准（以14px为基准字体）
// const size4 = getFontSize({
//   refWidth: 375,      // iPhone基准
//   refHeight: 667,
//   refFontSize: 14,    // 手机端基准14px
//   targetWidth: 1920,  // 转到桌面端
//   targetHeight: 1080,
//   strategy: 'area'
// });
// console.log(size4); // { px: 22, rem: 1.375 }

// // 示例5：链式转换
// const remValue = pxToRem(calcFontSize({
//   targetWidth: 4096,
//   targetHeight: 2160
// }));
// console.log(remValue); // 2