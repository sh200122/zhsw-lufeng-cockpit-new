import styles from './index.less';
import React from 'react';
function Square({ value, unit, color = '18, 208, 255', style, angle = null }) {
  return (
    <div className={styles.square} style={{ backgroundColor: `rgba(${color},0.3)`, ...style }}>
      <div style={{ width: '100%', height: '100%', position: 'relative' }}>
        {/* 上面边和下面边 ,1:top 2:bottom*/}
        {/* 四个小的标识 ,1:左上 2:右上 3:左下 4:右下*/}
        {angle ? (
          <>
            <div
              className={`${styles.line} ${styles.line1}`}
              style={{ borderColor: `rgba(${color}, 1)` }}
            />
            <div
              className={`${styles.line} ${styles.line2}`}
              style={{ borderColor: `rgba(${color}, 1)` }}
            />
            <div
              className={`${styles.AngleBorder} ${styles.AngleBorder1}`}
              style={{ borderColor: `rgba(${color}, 1)`, ...angle }}
            />
            <div
              className={`${styles.AngleBorder} ${styles.AngleBorder2}`}
              style={{ borderColor: `rgba(${color}, 1)`, ...angle }}
            />
            <div
              className={`${styles.AngleBorder} ${styles.AngleBorder3}`}
              style={{ borderColor: `rgba(${color}, 1)`, ...angle }}
            />
            <div
              className={`${styles.AngleBorder} ${styles.AngleBorder4}`}
              style={{ borderColor: `rgba(${color}, 1)`, ...angle }}
            />
          </>
        ) : (
          ''
        )}

        <div className={styles.value} style={{ color: `rgba(${color}, 1)` }}>
          {value}
        </div>
      </div>
    </div>
  );
}

export default Square;
