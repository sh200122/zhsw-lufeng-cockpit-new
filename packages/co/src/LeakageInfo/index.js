import React from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import blueIcon from './assets/blueIcon.png';
import greenIcon from './assets/greenIcon.png';
import { THEME_CONFIG, formatValue, resolveTheme } from './logic';
import './index.less';

const prefix = 'co-leakage-info';

const ICON_MAP = {
  blue: blueIcon,
  green: greenIcon,
};

export default function LeakageInfo(props) {
  const {
    theme = 'blue',
    label,
    value,
    unit = '%',
    iconSrc,
    blueIconSrc,
    greenIconSrc,
    className,
    style,
    ...otherProps
  } = props;

  const resolvedTheme = resolveTheme(theme);
  const themeConfig = THEME_CONFIG[resolvedTheme];
  const displayLabel = label ?? themeConfig.label;
  const valueText = formatValue(value);
  const resolvedIconSrc =
    iconSrc ||
    (resolvedTheme === 'blue' ? blueIconSrc || blueIcon : greenIconSrc || greenIcon);

  return (
    <div
      className={classNames(prefix, `${prefix}-${resolvedTheme}`, className)}
      style={style}
      {...otherProps}
    >
      <Image
        src={resolvedIconSrc}
        alt=""
        wrapperClassName={`${prefix}-icon`}
        width={44}
        height={44}
      />

      <div className={`${prefix}-content`}>
        {displayLabel != null && displayLabel !== '' ? (
          <Text text={displayLabel} className={`${prefix}-label`} />
        ) : null}
        {(valueText || (unit != null && unit !== '')) && (
          <div className={`${prefix}-value-wrap`}>
            {valueText ? (
              <Text text={valueText} className={`${prefix}-value`} />
            ) : null}
            {unit != null && unit !== '' ? (
              <Text text={unit} className={`${prefix}-unit`} />
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
