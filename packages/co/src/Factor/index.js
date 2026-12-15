import React from 'react';
import { NumberFlip, Text } from '@vtx/ui';
import classNames from 'classnames';
import './index.less';

const prefix = 'co-factor';

export default function Factor(props) {
  const {
    label,
    value,
    unit,
    theme = 'cyan',
    className,
    labelStyle,
    unitStyle,
    style,
    ...otherProps
  } = props;

  return (
    <div
      className={classNames(prefix, `${prefix}-${theme}`, className)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-content`}>
        {label != null && label !== '' && (
          <Text text={label} className={`${prefix}-label`} style={labelStyle} />
        )}
        <div className={`${prefix}-value`}>
          <div className={`${prefix}-value-num`}>
            <NumberFlip value={value} />
          </div>
          {unit && (
            <Text text={unit} className={`${prefix}-unit`} style={unitStyle} />
          )}
        </div>
      </div>
    </div>
  );
}
