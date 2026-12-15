import React from 'react';
import styles from './index.less';
import nodata from './nodata.png';

function Empty(props) {
  const { imgStyle = {} } = props;
  return (
    <div className={styles.empty}>
      <div className={styles.content}>
        <img alt="暂无数据" src={nodata} style={{ ...imgStyle }} />
      </div>
    </div>
  );
}
export default Empty;
