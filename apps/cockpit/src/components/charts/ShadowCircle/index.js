import styles from './index.less';
import React from 'react';
function ShadowCircle({ value, unit, color = '18, 208, 255', style }) {
  let { backgroundColor = '', textColor } = style;
  delete style.backgroundColor;
  return (
    <div className={styles.circle} style={style}>
      <div className={styles.outCircle} style={{ borderColor: `rgba(${color}, 1)` }} />
      <div
        className={styles.inCircle}
        style={{ borderColor: `rgba(${color}, 1)`, backgroundColor: backgroundColor }}
      >
        <div
          className={styles.value}
          style={{ color: textColor ? textColor : `rgba(${color}, 1)` }}
        >
          {value}
        </div>
        <div className={styles.unit} style={{ color: textColor ? textColor : `rgba(${color}, 1)` }}>
          {unit}
        </div>
      </div>
    </div>
  );
}

export default ShadowCircle;
