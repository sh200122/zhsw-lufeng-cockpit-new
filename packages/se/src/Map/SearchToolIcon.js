import React from 'react';
import classNames from 'classnames';
import { SearchOutlined } from '@ant-design/icons';
import outBorder from './assets/outBorder.png';
import innerBorder from './assets/innerBorder.png';

const prefix = 'se-map-search-tool-icon';

export default function SearchToolIcon(props) {
  const { className } = props;

  return (
    <span className={classNames(prefix, className)}>
      <img className={`${prefix}__out`} src={outBorder} alt="" aria-hidden />
      <img className={`${prefix}__inner`} src={innerBorder} alt="" aria-hidden />
      <SearchOutlined className={`${prefix}__symbol`} aria-hidden />
    </span>
  );
}
