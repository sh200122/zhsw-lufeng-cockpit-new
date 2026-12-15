/**
 * @func
 * @desc 水波球
 * @param {number} width 图形宽
 * @param {number} height 图形高
 * @param {string} boder 图形外圈颜色
 * @param {string} color 图形内圈颜色
 * @param {number} percentage 水波百分比数值
 * @param {string} text  图形文字
 */

import styles from './index.less';
import React from 'react';
function WaterBall({ width, height, border, color, percentage, text, textColor = null }) {
  let waveTop = (height - 10) * (percentage / 100); //水纹相对高度
  return (
    <div className={styles.container} style={{ width, height, border }}>
      <div className={styles.wave} style={{ boxShadow: `0px 0px 16px 8px ${color} inset` }}>
        <div
          className={styles.wave_mask}
          style={{
            width: (width - 10) * 2,
            height: (height - 10) * 2,
            top: `${40 - parseInt(waveTop)}px`,
            borderColor: `${color}`,
            // backgroundColor:`${color}`,
            // opacity:0.6
          }}
        ></div>
        <div
          className={styles.wave_mask2}
          style={{
            width: (width - 10) * 2,
            height: (height - 10) * 2,
            top: `${40 - parseInt(waveTop) + (height - 10) * 2 - 4}px`,
            borderColor: `${color}`,
            backgroundColor: `${color}`,
            opacity: 0.6,
          }}
        ></div>
        <div className={styles.content} title={text}>
          <div className={styles.label} style={textColor && { color: textColor }}>
            {text}
          </div>
        </div>
      </div>
    </div>
  );
}

export default WaterBall;

WaterBall.defaultProps = {
  width: 110,
  height: 110,
  border: '1px solid rgba(67, 255, 169, 0.4)',
  color: '#00FFA8',
  percentage: 10,
  text: '66%',
};
