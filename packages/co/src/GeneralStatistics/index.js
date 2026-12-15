import React from 'react';
import { Image, NumberFlip, Text } from '@vtx/ui';
import classNames from 'classnames';
import bg from './assets/bg.png';
import './index.less';

const prefix = 'co-general-statistics';

export default function GeneralStatistics(props) {
  const {
    label,
    value,
    unit,
    bgSrc,
    className,
    labelStyle,
    unitStyle,
    style,
    ...otherProps
  } = props;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <Image
        src={bgSrc || bg}
        wrapperClassName={`${prefix}-bg`}
        width={200}
        height={25}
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
        <div className={`${prefix}-value-wrap`}>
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
      </div>
    </div>
  );
}
