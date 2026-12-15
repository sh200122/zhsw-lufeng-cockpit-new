import styles from './index.less';
import React from 'react';
function Circle({ value, unit, color = '18, 208, 255', style }) {
  return (
    <div className={styles.circle} style={style}>
      <div className={styles.outCircle} style={{ borderColor: `rgba(${color}, 1)` }} />
      <div className={styles.inCircle} style={{ borderColor: `rgba(${color}, 0.3)` }}>
        <div className={styles.value} style={{ color: `rgba(${color}, 1)` }}>
          {value}
        </div>
        <div className={styles.unit}>{unit}</div>
      </div>
    </div>
  );
}

export default Circle;
