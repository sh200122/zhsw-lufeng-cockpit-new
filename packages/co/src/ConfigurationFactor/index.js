import React from 'react';
import classNames from 'classnames';
import { Text } from '@vtx/ui';
import './index.less';

const prefix = 'co-configuration-factor';

export default function ConfigurationFactor(props) {
  const {
    label,
    value,
    unit,
    className,
    style,
    ...otherProps
  } = props;

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      {label != null && label !== '' && (
        <Text text={label} className={`${prefix}-label`} />
      )}
      <div className={`${prefix}-value-box`}>
        {value != null && value !== '' && (
          <Text text={value} className={`${prefix}-value`} />
        )}
        {unit != null && unit !== '' && (
          <Text text={unit} className={`${prefix}-unit`} />
        )}
      </div>
    </div>
  );
}
