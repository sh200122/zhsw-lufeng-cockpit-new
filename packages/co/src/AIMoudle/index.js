import React from 'react';
import { Image, Text } from '@vtx/ui';
import classNames from 'classnames';
import avatar from './assets/avatar.apng';
import glow from './assets/glow.png';
import line from './assets/line.png';
import shadowWide from './assets/shadowWide.svg';
import shadowNarrow from './assets/shadowNarrow.svg';
import './index.less';

const prefix = 'co-ai-moudle';

const LINE_POSITIONS = [
  `${prefix}-line-1`,
  `${prefix}-line-2`,
  `${prefix}-line-3`,
  `${prefix}-line-4`,
];

export default function AIMoudle(props) {
  const {
    label = '生产助手',
    className,
    style,
    avatarSrc,
    glowSrc,
    shadowWideSrc,
    shadowNarrowSrc,
    lineSrc,
    labelStyle,
    onClick,
    ...otherProps
  } = props;

  const lineImage = lineSrc || line;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      {...otherProps}
    >
      <div className={`${prefix}-glow`}>
        <Image
          src={glowSrc || glow}
          wrapperClassName={`${prefix}-glow-img`}
          width={171.751}
          height={128.814}
          alt=""
        />
      </div>
      <Image
        src={avatarSrc || avatar}
        wrapperClassName={`${prefix}-avatar`}
        width={84}
        height={84}
        alt=""
      />
      {LINE_POSITIONS.map((positionClass) => (
        <Image
          key={positionClass}
          src={lineImage}
          wrapperClassName={classNames(`${prefix}-line`, positionClass)}
          width={8}
          height={34.4}
          alt=""
        />
      ))}
      <Image
        src={shadowWideSrc || shadowWide}
        wrapperClassName={`${prefix}-shadow-wide`}
        width={110.4}
        height={22.4}
        alt=""
      />
      <Image
        src={shadowNarrowSrc || shadowNarrow}
        wrapperClassName={`${prefix}-shadow-narrow`}
        width={80}
        height={22.4}
        alt=""
      />
      {label != null && label !== '' && (
        <Text
          text={label}
          className={`${prefix}-label`}
          style={labelStyle}
        />
      )}
    </div>
  );
}
