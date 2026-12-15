import React from 'react';
import classNames from 'classnames';
import { Icon, NumberFlip, Text } from '@vtx/ui';
import circleBg from './assets/circleBg.svg';
import { SIZE_CONFIG, THEME_CONFIG } from './logic';
import './index.less';

const prefix = 'co-factor-leakage';

export default function FactorLeakage(props) {
  const {
    label,
    value,
    unit,
    theme = 'blue',
    size = 'large',
    className,
    icon,
    iconSrc,
    iconDom,
    iconWidth,
    iconHeight,
    circleBgSrc,
    labelStyle,
    unitStyle,
    style,
    ...otherProps
  } = props;

  const themeConfig = THEME_CONFIG[theme] || THEME_CONFIG.blue;
  const sizeConfig = SIZE_CONFIG[size] || SIZE_CONFIG.large;
  const resolvedIconSize = iconWidth ?? sizeConfig.iconInnerSize;
  const resolvedIconHeight = iconHeight ?? sizeConfig.iconInnerSize;
  const resolvedCircleBg = circleBgSrc || circleBg;

  const renderIcon = () => {
    if (iconDom) {
      return iconDom;
    }
    if (iconSrc) {
      return (
        <Icon
          src={iconSrc}
          width={resolvedIconSize}
          height={resolvedIconHeight}
          className={`${prefix}-icon`}
        />
      );
    }
    if (icon) {
      return (
        <Icon
          icon={icon}
          width={resolvedIconSize}
          height={resolvedIconHeight}
          className={`${prefix}-icon`}
        />
      );
    }
    return null;
  };

  const iconNode = renderIcon();

  return (
    <div
      className={classNames(prefix, `${prefix}-${theme}`, `${prefix}-${size}`, className)}
      style={style}
      {...otherProps}
    >
      <div
        className={`${prefix}-visual`}
        style={{
          width: sizeConfig.visualWidth,
          height: sizeConfig.visualHeight,
        }}
      >
        <div
          className={`${prefix}-visual-bg`}
          style={{
            background: themeConfig.circleBg,
            WebkitMaskImage: `url(${resolvedCircleBg})`,
            maskImage: `url(${resolvedCircleBg})`,
          }}
        />
        {iconNode && (
          <div
            className={`${prefix}-icon-center`}
            style={{ top: sizeConfig.iconTop }}
          >
            {iconNode}
          </div>
        )}
      </div>

      <div
        className={`${prefix}-content`}
        style={{ marginLeft: sizeConfig.contentGap }}
      >
        {label != null && label !== '' && (
          <Text
            text={label}
            className={`${prefix}-label`}
            style={{
              letterSpacing: sizeConfig.labelLetterSpacing,
              ...labelStyle,
            }}
          />
        )}
        <div
          className={`${prefix}-value`}
          style={{
            marginTop: sizeConfig.labelValueGap,
            gap: sizeConfig.valueUnitGap,
          }}
        >
          {value != null && value !== '' && (
            <div
              className={`${prefix}-value-num`}
              style={{
                fontSize: sizeConfig.valueFontSize,
                lineHeight: `${sizeConfig.valueLineHeight}px`,
                backgroundImage: themeConfig.valueGradient,
              }}
            >
              <NumberFlip value={value} />
            </div>
          )}
          {unit != null && unit !== '' && (
            <Text
              text={unit}
              className={`${prefix}-unit`}
              style={{
                fontSize: sizeConfig.unitFontSize,
                lineHeight: `${sizeConfig.unitLineHeight}px`,
                letterSpacing: sizeConfig.unitLetterSpacing,
                backgroundImage: themeConfig.valueGradient,
                ...unitStyle,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
