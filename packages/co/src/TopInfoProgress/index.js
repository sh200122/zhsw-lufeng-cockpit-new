import React from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import fillBlue from './assets/fillBlue.svg';
import fillGold from './assets/fillGold.svg';
import fillOrange from './assets/fillOrange.svg';
import markerBlue from './assets/markerBlue.svg';
import markerGold from './assets/markerGold.svg';
import markerOrange from './assets/markerOrange.svg';
import rankBadge from './assets/rankBadge.svg';
import trackBg from './assets/trackBg.svg';
import './index.less';

const prefix = 'co-top-info-progress';

const THEME_CONFIG = {
  gold: {
    fill: fillGold,
    marker: markerGold,
  },
  blue: {
    fill: fillBlue,
    marker: markerBlue,
  },
  orange: {
    fill: fillOrange,
    marker: markerOrange,
  },
};

export default function TopInfoProgress(props) {
  const {
    rank,
    label,
    title,
    value,
    unit = '次',
    progress = 0,
    theme = 'gold',
    trackBgSrc,
    fillSrc,
    markerSrc,
    rankBadgeSrc,
    className,
    style,
    ...otherProps
  } = props;

  const name = label ?? title;
  const themeConfig = THEME_CONFIG[theme] || THEME_CONFIG.gold;
  const clampedProgress = Math.max(0, Math.min(100, Number(progress) || 0));
  const markerLeft =
    clampedProgress <= 0
      ? '0px'
      : clampedProgress >= 100
        ? 'calc(100% - 15px)'
        : `calc(${clampedProgress}% - 7.5px)`;

  return (
    <div
      className={classNames(prefix, `${prefix}-${theme}`, className)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-header`}>
        <div className={`${prefix}-left`}>
          <div className={`${prefix}-rank`}>
            <Image
              src={rankBadgeSrc || rankBadge}
              alt=""
              wrapperClassName={`${prefix}-rank-badge`}
              width={18.208}
              height={18.208}
            />
            {rank != null && rank !== '' && (
              <Text text={rank} className={`${prefix}-rank-text`} />
            )}
          </div>
          {name != null && name !== '' && (
            <Text text={name} className={`${prefix}-label`} />
          )}
        </div>
        <div className={`${prefix}-count`}>
          {value != null && value !== '' && (
            <Text text={value} className={`${prefix}-count-value`} />
          )}
          {unit != null && unit !== '' && (
            <Text text={unit} className={`${prefix}-count-unit`} />
          )}
        </div>
      </div>
      <div className={`${prefix}-progress`}>
        <Image
          src={trackBgSrc || trackBg}
          alt=""
          wrapperClassName={`${prefix}-track`}
          width={400}
          height={5}
        />
        <Image
          src={fillSrc || themeConfig.fill}
          alt=""
          wrapperClassName={`${prefix}-fill`}
          width={400}
          height={5}
          wrapperStyle={{ width: `${clampedProgress}%` }}
        />
        <Image
          src={markerSrc || themeConfig.marker}
          alt=""
          wrapperClassName={`${prefix}-marker`}
          width={15}
          height={15}
          wrapperStyle={{ left: markerLeft }}
        />
      </div>
    </div>
  );
}
