import React from 'react';
import { Icon, Image, NumberFlip, Text } from '@vtx/ui';
import classNames from 'classnames';
import circleBg from './assets/circleBg.png';
import verticalLine from './assets/verticalLine.png';
import dot from './assets/dot.png';
import divide from './assets/divide.png';
import './index.less';

const prefix = 'co-factor-vertical-line';

export default function FactorVerticalLine(props) {
  const {
    label,
    value,
    unit,
    theme = 'blue',
    className,
    icon,
    iconSrc,
    iconDom,
    circleBgSrc,
    verticalLineSrc,
    dotSrc,
    dividerSrc,
    labelStyle,
    unitStyle,
    style,
    ...otherProps
  } = props;

  const renderIcon = () => {
    if (iconDom) {
      return iconDom;
    }
    if (iconSrc) {
      return (
        <Icon
          src={iconSrc}
          width={42}
          height={42}
          className={`${prefix}-icon`}
        />
      );
    }
    if (icon) {
      return (
        <Icon icon={icon} width={42} height={42} className={`${prefix}-icon`} />
      );
    }
    return null;
  };

  const iconNode = renderIcon();

  return (
    <div
      className={classNames(prefix, `${prefix}-${theme}`, className)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-left`}>
        <div className={`${prefix}-icon-wrap`}>
          <Image
            src={circleBgSrc || circleBg}
            wrapperClassName={`${prefix}-icon-bg`}
            width={32}
            height={32}
            alt=""
          />
          {iconNode && (
            <div className={`${prefix}-icon-center`}>{iconNode}</div>
          )}
        </div>
        <div className={`${prefix}-track`}>
          <Image
            src={verticalLineSrc || verticalLine}
            wrapperClassName={`${prefix}-track-line`}
            width={1}
            height={24}
            alt=""
          />
          <Image
            src={dotSrc || dot}
            wrapperClassName={`${prefix}-track-dot`}
            width={8}
            height={4}
            alt=""
          />
        </div>
      </div>
      <div className={`${prefix}-content`}>
        {label != null && label !== '' && (
          <Text text={label} className={`${prefix}-label`} style={labelStyle} />
        )}
        <Image
          src={dividerSrc || divide}
          wrapperClassName={`${prefix}-divider`}
          width={156}
          height={2}
          alt=""
        />
        <div className={`${prefix}-value-wrap`}>
          <div className={`${prefix}-value-bg`} />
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
    </div>
  );
}
