import React from 'react';
import { Image, Text } from '@vtx/ui';
import classNames from 'classnames';
import cloudBg from './assets/cloud.png';
import './index.less';

const prefix = 'co-cloue-title';

export default function CloueTitle(props) {
  const {
    title,
    text,
    bgSrc,
    className,
    style,
    onClick,
    ...otherProps
  } = props;

  const label = title ?? text;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      {...otherProps}
    >
      <Image
        src={bgSrc || cloudBg}
        alt=""
        wrapperClassName={`${prefix}-bg`}
        width={160}
        height={42}
      />
      {label != null && label !== '' && (
        <Text text={label} className={`${prefix}-text`} />
      )}
    </div>
  );
}
