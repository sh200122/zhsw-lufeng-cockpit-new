/**
 *  暂无数据
 *  type：展示类型  charts--图表  data--数据
 */
import React from 'react';
import classNames from 'classnames';
import chartEmpty from './assets/chartEmpty.png';
import dataEmpty from './assets/dataEmpty.png';
import './index.less';

const prefix = 'co-my-empty';
const MyEmpty = (props) => {
  const { type = 'data', text = '暂无数据', style = {}, imgStyle = {}, className } =
    props || {};
  const P = {
    charts: chartEmpty,
    data: dataEmpty,
  };
  const imgUrl = P[type] || dataEmpty;
  return (
    <div className={classNames(`${prefix}`, className)} style={style}>
      <img src={imgUrl} className={classNames(`${prefix}-imgIcon`)} style={imgStyle} alt="" />
      <div className={classNames(`${prefix}-text`)}>{text}</div>
    </div>
  );
};

export default MyEmpty;
