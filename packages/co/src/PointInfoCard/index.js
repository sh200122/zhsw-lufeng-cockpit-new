import React from 'react';
import classNames from 'classnames';
import { Icon, Image, Text } from '@vtx/ui';
import cardBg from './assets/cardBg.svg';
import cornerDot from './assets/cornerDot.svg';
import dividerBlue from './assets/dividerBlue.svg';
import dividerGreen from './assets/dividerGreen.svg';
import dividerRed from './assets/dividerRed.svg';
import headerBg from './assets/headerBg.svg';
import iconFrame from './assets/iconFrame.png';
import './index.less';

const prefix = 'co-point-info-card';

const DIVIDER_MAP = {
  blue: dividerBlue,
  red: dividerRed,
  green: dividerGreen,
  cyan: dividerBlue,
};

const DEFAULT_ITEMS = [
  { label: '异常类型', value: '限值报警', valueTheme: 'blue', dividerTheme: 'blue' },
  { label: '异常值', value: '83.4%', valueTheme: 'red', dividerTheme: 'red' },
  { label: '阈值上限', value: '83.4', unit: 'MPA', valueTheme: 'green', dividerTheme: 'green' },
  { label: '阈值下限', value: '83.4', unit: 'MPA', valueTheme: 'cyan', dividerTheme: 'blue' },
];

export default function PointInfoCard(props) {
  const {
    title,
    name,
    icon,
    iconSrc,
    iconDom,
    iconWidth = 16,
    iconHeight = 16,
    items = DEFAULT_ITEMS,
    cardBgSrc,
    headerBgSrc,
    iconFrameSrc,
    className,
    style,
    ...otherProps
  } = props;

  const cardTitle = title ?? name;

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
    if (icon) {
      return (
        <Icon
          icon={icon}
          width={iconWidth}
          height={iconHeight}
          className={`${prefix}-icon`}
        />
      );
    }
    return null;
  };

  const iconNode = renderIcon();

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <Image
        src={cardBgSrc || cardBg}
        alt=""
        wrapperClassName={`${prefix}-card-bg`}
        width={400}
        height={103}
      />
      <Image
        src={headerBgSrc || headerBg}
        alt=""
        wrapperClassName={`${prefix}-header-bg`}
        width={400}
        height={38}
      />
      <div className={`${prefix}-header`}>
        <div className={`${prefix}-icon-wrap`}>
          <Image
            src={iconFrameSrc || iconFrame}
            alt=""
            wrapperClassName={`${prefix}-icon-frame`}
            width={30}
            height={30}
          />
          <span className={`${prefix}-icon-inner`} aria-hidden />
          <Image
            src={cornerDot}
            alt=""
            wrapperClassName={`${prefix}-corner ${prefix}-corner-bl`}
            width={2}
            height={2}
          />
          <Image
            src={cornerDot}
            alt=""
            wrapperClassName={`${prefix}-corner ${prefix}-corner-br`}
            width={2}
            height={2}
          />
          {iconNode && <div className={`${prefix}-icon-main`}>{iconNode}</div>}
        </div>
        {cardTitle != null && cardTitle !== '' && (
          <Text text={cardTitle} className={`${prefix}-title`} />
        )}
      </div>
      <div className={`${prefix}-body`}>
        {items.map((item, index) => {
          const dividerTheme = item.dividerTheme || item.valueTheme || 'blue';
          const dividerSrc = item.dividerSrc || DIVIDER_MAP[dividerTheme] || dividerBlue;

          return (
            <div
              key={item.key || item.label || index}
              className={`${prefix}-item`}
            >
              <Image
                src={dividerSrc}
                alt=""
                wrapperClassName={`${prefix}-divider`}
                width={1}
                height={35}
              />
              <div className={`${prefix}-item-content`}>
                {item.label != null && item.label !== '' && (
                  <Text text={item.label} className={`${prefix}-item-label`} />
                )}
                <div className={`${prefix}-item-value-row`}>
                  {item.value != null && item.value !== '' && (
                    <Text
                      text={item.value}
                      className={classNames(
                        `${prefix}-item-value`,
                        item.valueTheme && `${prefix}-item-value-${item.valueTheme}`,
                      )}
                    />
                  )}
                  {item.unit != null && item.unit !== '' && (
                    <Text
                      text={item.unit}
                      className={classNames(
                        `${prefix}-item-unit`,
                        item.valueTheme && `${prefix}-item-value-${item.valueTheme}`,
                      )}
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
