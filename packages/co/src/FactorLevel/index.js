import React from 'react';
import classNames from 'classnames';
import { Icon, Image, Text } from '@vtx/ui';
import badgeBlue from './assets/badgeBlue.svg';
import badgeCyan from './assets/badgeCyan.svg';
import badgeGreen from './assets/badgeGreen.svg';
import star from './assets/star.png';
import './index.less';

const prefix = 'co-factor-level';

const THEME_CONFIG = {
  blue: {
    badge: badgeBlue,
    defaultIcon: 'ystz',
    iconWidth: 26,
    iconHeight: 23,
  },
  cyan: {
    badge: badgeCyan,
    defaultIcon: 'ksxw',
    iconWidth: 26,
    iconHeight: 26,
  },
  green: {
    badge: badgeGreen,
    defaultIcon: 'lyxw',
    iconWidth: 26,
    iconHeight: 26,
  },
};

function clampLevel(level, maxLevel) {
  const numeric = Number(level);
  if (Number.isNaN(numeric)) {
    return 0;
  }
  return Math.min(maxLevel, Math.max(0, Math.round(numeric)));
}

export default function FactorLevel(props) {
  const {
    label,
    level = 0,
    maxLevel = 3,
    theme = 'blue',
    icon,
    iconSrc,
    iconDom,
    iconWidth,
    iconHeight,
    badgeSrc,
    starSrc,
    className,
    labelStyle,
    style,
    ...otherProps
  } = props;

  const themeConfig = THEME_CONFIG[theme] || THEME_CONFIG.blue;
  const resolvedLevel = clampLevel(level, maxLevel);
  const resolvedIcon = icon ?? themeConfig.defaultIcon;
  const resolvedIconWidth = iconWidth ?? themeConfig.iconWidth;
  const resolvedIconHeight = iconHeight ?? themeConfig.iconHeight;

  const renderIcon = () => {
    if (iconDom) {
      return iconDom;
    }
    if (iconSrc) {
      return (
        <Icon
          src={iconSrc}
          width={resolvedIconWidth}
          height={resolvedIconHeight}
          className={`${prefix}-icon`}
        />
      );
    }
    if (resolvedIcon) {
      return (
        <Icon
          icon={resolvedIcon}
          width={resolvedIconWidth}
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
      className={classNames(prefix, `${prefix}-${theme}`, className)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-badge`}>
        <Image
          src={badgeSrc || themeConfig.badge}
          wrapperClassName={`${prefix}-badge-bg`}
          width={44}
          height={44}
          alt=""
        />
        {iconNode && <div className={`${prefix}-icon-wrap`}>{iconNode}</div>}
      </div>
      <div className={`${prefix}-content`}>
        {label != null && label !== '' && (
          <Text text={label} className={`${prefix}-label`} style={labelStyle} />
        )}
        <div className={`${prefix}-stars`}>
          {Array.from({ length: maxLevel }).map((_, index) => (
            <Image
              key={`star-${index}`}
              src={starSrc || star}
              wrapperClassName={classNames(`${prefix}-star`, {
                [`${prefix}-star-active`]: index < resolvedLevel,
                [`${prefix}-star-inactive`]: index >= resolvedLevel,
              })}
              width={16}
              height={16}
              alt=""
            />
          ))}
        </div>
      </div>
    </div>
  );
}
