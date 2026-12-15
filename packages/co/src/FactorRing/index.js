import React from 'react';
import classNames from 'classnames';
import { Icon, Image, NumberFlip, Text } from '@vtx/ui';
import ringFrameBlue from './assets/ringFrameBlue.svg';
import ringFrameGray from './assets/ringFrameGray.svg';
import ringFrameOrange from './assets/ringFrameOrange.svg';
import ringFrameRed from './assets/ringFrameRed.svg';
import './index.less';

const prefix = 'co-factor-ring';

const THEME_CONFIG = {
  blue: {
    ringFrame: ringFrameBlue,
    ringPosition: 'right',
    align: 'center',
    defaultIcon: 'ylbd',
  },
  orange: {
    ringFrame: ringFrameOrange,
    ringPosition: 'left',
    align: 'center',
    defaultIcon: 'yldb',
  },
  red: {
    ringFrame: ringFrameRed,
    ringPosition: 'left',
    align: 'center',
    defaultIcon: 'ylbj',
  },
  gray: {
    ringFrame: ringFrameGray,
    ringPosition: 'right',
    align: 'start',
    defaultIcon: 'sblx',
  },
};

export default function FactorRing(props) {
  const {
    label,
    value,
    unit,
    theme = 'blue',
    icon,
    iconSrc,
    iconDom,
    iconWidth = 20,
    iconHeight = 20,
    ringFrameSrc,
    ringPosition,
    className,
    labelStyle,
    unitStyle,
    style,
    ...otherProps
  } = props;

  const themeConfig = THEME_CONFIG[theme] || THEME_CONFIG.blue;
  const resolvedRingPosition = ringPosition || themeConfig.ringPosition;
  const resolvedIcon = icon ?? themeConfig.defaultIcon;

  const renderIcon = () => {
    if (iconDom) {
      return iconDom;
    }
    if (iconSrc) {
      return (
        <Icon
          src={iconSrc}
          width={iconWidth}
          height={iconHeight}
          className={`${prefix}-icon`}
        />
      );
    }
    if (resolvedIcon) {
      return (
        <Icon
          icon={resolvedIcon}
          width={iconWidth}
          height={iconHeight}
          className={`${prefix}-icon`}
        />
      );
    }
    return null;
  };

  const iconNode = renderIcon();

  const contentNode = (
    <div className={`${prefix}-content`}>
      <div className={`${prefix}-value-row`}>
        <div className={`${prefix}-value`}>
          <NumberFlip value={value} />
        </div>
        {unit != null && unit !== '' && (
          <Text text={unit} className={`${prefix}-unit`} style={unitStyle} />
        )}
      </div>
      {label != null && label !== '' && (
        <Text text={label} className={`${prefix}-label`} style={labelStyle} />
      )}
    </div>
  );

  const ringNode = (
    <div className={`${prefix}-ring`}>
      <Image
        src={ringFrameSrc || themeConfig.ringFrame}
        wrapperClassName={`${prefix}-ring-frame`}
        width={38}
        height={38}
        alt=""
      />
      {iconNode && <div className={`${prefix}-icon-wrap`}>{iconNode}</div>}
    </div>
  );

  return (
    <div
      className={classNames(
        prefix,
        `${prefix}-${theme}`,
        `${prefix}-ring-${resolvedRingPosition}`,
        `${prefix}-align-${themeConfig.align}`,
        className,
      )}
      style={style}
      {...otherProps}
    >
      {resolvedRingPosition === 'left' ? (
        <>
          {ringNode}
          {contentNode}
        </>
      ) : (
        <>
          {contentNode}
          {ringNode}
        </>
      )}
    </div>
  );
}
