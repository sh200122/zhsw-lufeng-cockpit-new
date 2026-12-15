import React from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import circleBg from './assets/circleBg.svg';
import bottomBg from './assets/bottomBg.png';
import { THEME_CONFIG, formatValue, resolveTheme } from './logic';
import './index.less';

const prefix = 'co-pipe-health-card';

export default function PipeHealthCard(props) {
  const {
    label,
    value,
    unit = 'km',
    theme = 'supply',
    circleBgSrc,
    pipeSrc,
    bottomBgSrc,
    className,
    style,
    ...otherProps
  } = props;

  const resolvedTheme = resolveTheme(theme);
  const themeConfig = THEME_CONFIG[resolvedTheme];
  const displayLabel = label ?? themeConfig.label;
  const valueText = formatValue(value);

  return (
    <div
      className={classNames(prefix, `${prefix}-${resolvedTheme}`, className)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-bg`} aria-hidden />
      <Image
        src={bottomBgSrc || bottomBg}
        alt=""
        wrapperClassName={`${prefix}-bottom-bg`}
        width={205}
        height={54}
      />

      <div className={`${prefix}-icon-wrap`}>
        <div className={`${prefix}-pedestal`}>
          <Image
            src={circleBgSrc || circleBg}
            alt=""
            wrapperClassName={`${prefix}-pedestal-img`}
            width={60}
            height={53}
          />
          {themeConfig.usePedestalTint ? (
            <span
              className={`${prefix}-pedestal-tint`}
              style={{ backgroundColor: themeConfig.pedestalColor }}
              aria-hidden
            />
          ) : null}
        </div>
        <div className={`${prefix}-pipe`}>
          {pipeSrc ? (
            <Image
              src={pipeSrc}
              alt=""
              wrapperClassName={`${prefix}-pipe-img`}
              width={50}
              height={50}
            />
          ) : (
            <span className={`${prefix}-pipe-shape`} aria-hidden />
          )}
        </div>
      </div>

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
