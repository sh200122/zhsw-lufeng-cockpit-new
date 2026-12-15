import React from 'react';
import classNames from 'classnames';
import outBorder from './assets/outBorder.png';
import innerBorder from './assets/innerBorder.png';
import layerIcon from './assets/layerIcon.png';

const prefix = 'se-map-layer-tool-icon';

export default function LayerToolIcon(props) {
  const { className } = props;

  return (
    <span className={classNames(prefix, className)}>
      <img className={`${prefix}__out`} src={outBorder} alt="" aria-hidden />
      <img className={`${prefix}__inner`} src={innerBorder} alt="" aria-hidden />
      <img className={`${prefix}__symbol`} src={layerIcon} alt="" aria-hidden />
    </span>
  );
}
