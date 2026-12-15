import React from 'react';
import classNames from 'classnames';
import { Text } from '@vtx/ui';
import {
  THEME_CONFIG,
  formatValue,
  normalizeItems,
} from './logic';
import './index.less';

const prefix = 'co-real-time-monitoring';

function RealTimeMonitoringItem(props) {
  const { item } = props;
  const theme = THEME_CONFIG[item.theme] ? item.theme : 'blue';
  const themeConfig = THEME_CONFIG[theme];
  const valueText = formatValue(item.value);

  return (
    <div
      className={classNames(`${prefix}-item`, `${prefix}-item-${theme}`)}
      style={{ background: themeConfig.bgGradient }}
    >
      <div className={`${prefix}-row`}>
        {item.label != null && item.label !== '' ? (
          <Text text={item.label} className={`${prefix}-label`} />
        ) : null}
        {(valueText || (item.unit != null && item.unit !== '')) && (
          <div className={`${prefix}-value-wrap`}>
            {valueText ? (
              <Text text={valueText} className={`${prefix}-value`} />
            ) : null}
            {item.unit != null && item.unit !== '' ? (
              <Text text={item.unit} className={`${prefix}-unit`} />
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}

export default function RealTimeMonitoring(props) {
  const {
    items,
    label,
    value,
    unit,
    theme = 'blue',
    gap = 12,
    className,
    style,
    ...otherProps
  } = props;

  const resolvedItems = normalizeItems({
    items,
    label,
    value,
    unit,
    theme,
  });

  if (!resolvedItems.length) {
    return null;
  }

  return (
    <div
      className={classNames(prefix, className)}
      style={{ gap, ...style }}
      {...otherProps}
    >
      {resolvedItems.map((item) => (
        <RealTimeMonitoringItem key={item.key} item={item} />
      ))}
    </div>
  );
}
