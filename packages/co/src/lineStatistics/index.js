import React from 'react';
import { Image, NumberFlip, Text } from '@vtx/ui';
import classNames from 'classnames';
import line from './assets/line.svg';
import './index.less';

const prefix = 'co-line-statistics';

export default function LineStatistics(props) {
  const {
    label,
    value,
    unit,
    lineSrc,
    className,
    labelStyle,
    unitStyle,
    style,
    ...otherProps
  } = props;

  const lineImage = lineSrc || line;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <Image
        src={lineImage}
        wrapperClassName={`${prefix}-line`}
        width={120}
        height={1}
        alt=""
      />
      <div className={`${prefix}-content`}>
        {label != null && label !== '' && (
          <Text
            text={label}
            className={`${prefix}-label`}
            style={labelStyle}
          />
        )}
        {value != null && value !== '' && (
          <div className={`${prefix}-value`}>
            <NumberFlip value={value} />
          </div>
        )}
        {unit != null && unit !== '' && (
          <Text
            text={unit}
            className={`${prefix}-unit`}
            style={unitStyle}
          />
        )}
      </div>
      <Image
        src={lineImage}
        wrapperClassName={`${prefix}-line`}
        width={120}
        height={1}
        alt=""
      />
    </div>
  );
}
