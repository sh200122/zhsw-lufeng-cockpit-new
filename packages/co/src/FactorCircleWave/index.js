import React from 'react';
import { Icon, Image, NumberFlip, Text } from '@vtx/ui';
import classNames from 'classnames';
import titleBg from './assets/titleBg.png';
import waveCircle from './assets/waveCircle.png';
import './index.less';

const prefix = 'co-factor-circle-wave';

export default function FactorCircleWave(props) {
  const {
    label,
    value,
    unit,
    theme = 'green',
    className,
    icon,
    iconSrc,
    iconDom,
    waveCircleSrc,
    showLabelBg = false,
    labelBgSrc,
    labelBgWidth = 129,
    labelBgHeight = 36,
    circleSize = 56,
    iconSize = 42,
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
          width={iconSize}
          height={iconSize}
          className={`${prefix}-icon`}
        />
      );
    }
    if (icon) {
      return (
        <Icon
          icon={icon}
          width={iconSize}
          height={iconSize}
          className={`${prefix}-icon`}
        />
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
      <div
        className={`${prefix}-left`}
        style={{ width: circleSize, height: circleSize }}
      >
        <Image
          src={waveCircleSrc || waveCircle}
          wrapperClassName={`${prefix}-wave`}
          width={circleSize}
          height={circleSize}
          alt=""
        />
        {iconNode && <div className={`${prefix}-icon-wrap`}>{iconNode}</div>}
      </div>
      <div className={`${prefix}-content`}>
        {label != null && label !== '' && (
          <div
            className={classNames(`${prefix}-label-wrap`, {
              [`${prefix}-label-wrap-with-bg`]: showLabelBg,
            })}
            style={
              showLabelBg
                ? { width: labelBgWidth, height: labelBgHeight }
                : undefined
            }
          >
            {showLabelBg && (
              <Image
                src={labelBgSrc || titleBg}
                alt=""
                wrapperClassName={`${prefix}-label-bg`}
                width={labelBgWidth}
                height={labelBgHeight}
              />
            )}
            <Text text={label} className={`${prefix}-label`} style={labelStyle} />
          </div>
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
