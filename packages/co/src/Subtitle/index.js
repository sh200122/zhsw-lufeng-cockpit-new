import React from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import icon from './assets/icon.png';
import './index.less';

const prefix = 'co-subtitle';

export default function Subtitle(props) {
  const {
    title,
    text,
    children,
    extra,
    iconSrc,
    className,
    style,
    ...otherProps
  } = props;

  const label = children ?? title ?? text;
  const hasExtra = extra != null && extra !== false;

  return (
    <div
      className={classNames(
        prefix,
        { [`${prefix}-with-extra`]: hasExtra },
        className,
      )}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-main`}>
        <Image
          src={iconSrc || icon}
          alt=""
          wrapperClassName={`${prefix}-icon`}
          width={3}
          height={14}
        />
        {label != null && label !== '' ? (
          typeof label === 'string' || typeof label === 'number' ? (
            <Text text={label} className={`${prefix}-text`} />
          ) : (
            <div className={`${prefix}-text`}>{label}</div>
          )
        ) : null}
      </div>
      {hasExtra ? <div className={`${prefix}-extra`}>{extra}</div> : null}
    </div>
  );
}
