import React from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import circleIcon from './assets/circleIcon.svg';
import './index.less';

const prefix = 'co-circle-title';

export default function CircleTitle(props) {
  const {
    title,
    text,
    iconSrc,
    children,
    className,
    style,
    ...otherProps
  } = props;

  const label = children ?? title ?? text;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <Image
        src={iconSrc || circleIcon}
        alt=""
        wrapperClassName={`${prefix}-icon`}
        width={34}
        height={31}
      />
      {label != null && label !== '' && (
        typeof label === 'string' || typeof label === 'number' ? (
          <Text text={label} className={`${prefix}-text`} />
        ) : (
          <div className={`${prefix}-text`}>{label}</div>
        )
      )}
    </div>
  );
}
