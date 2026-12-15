import React from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import titleBg from './assets/bg.png';
import titleIcon from './assets/icon.png';
import './index.less';

const prefix = 'co-top-title';

export default function TopTitle(props) {
  const {
    title,
    text,
    bgSrc,
    iconSrc,
    className,
    style,
    ...otherProps
  } = props;

  const label = title ?? text;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <Image
        src={bgSrc || titleBg}
        alt=""
        wrapperClassName={`${prefix}-bg`}
        width={266}
        height={20}
      />
      <div className={`${prefix}-main`}>
        <Image
          src={iconSrc || titleIcon}
          alt=""
          wrapperClassName={`${prefix}-icon`}
          width={15.116}
          height={12}
        />
        {label != null && label !== '' && (
          <Text text={label} className={`${prefix}-text`} />
        )}
        <Image
          src={iconSrc || titleIcon}
          alt=""
          wrapperClassName={classNames(`${prefix}-icon`, `${prefix}-icon-right`)}
          width={15.116}
          height={12}
        />
      </div>
    </div>
  );
}
