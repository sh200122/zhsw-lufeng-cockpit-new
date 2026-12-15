import React from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import lineGreen from './assets/lineGreen.svg';
import lineRed from './assets/lineRed.svg';
import dotGreen from './assets/dotGreen.png';
import dotRed from './assets/dotRed.png';
import trendDown from './assets/down.png';
import trendUp from './assets/up.png';
import {
  formatCompareValue,
  hasCompareValue,
  normalizeItems,
  resolveDotType,
  resolveDividerSrc,
  resolveItemLabel,
  shouldShowCompareTrend,
} from './logic';
import './index.less';

const prefix = 'co-tong-huan-info';

function TongHuanInfoItem(props) {
  const {
    item,
    unit = '%',
    precision = 1,
    showDivider = true,
    trendUpSrc,
    trendDownSrc,
    dotRedSrc,
    dotGreenSrc,
    lineRedSrc,
    lineGreenSrc,
  } = props;

  const label = resolveItemLabel(item);
  const dotType = resolveDotType(item);
  const dotSrc =
    item.dotSrc ||
    (dotType === 'red' ? dotRedSrc || dotRed : dotGreenSrc || dotGreen);
  const showValue = hasCompareValue(item);
  const trend = item.trend || 'up';
  const trendSrc =
    item.trendIconSrc ||
    (trend === 'down' ? trendDownSrc || trendDown : trendUpSrc || trendUp);
  const itemUnit = item.unit ?? unit;
  const itemPrecision = item.precision ?? precision;
  const valueText = formatCompareValue(item.value, itemPrecision);
  const showTrend = item.showTrend ?? shouldShowCompareTrend(item.value);
  const dividerSrc = resolveDividerSrc(item, {
    lineRedSrc: lineRedSrc || lineRed,
    lineGreenSrc: lineGreenSrc || lineGreen,
  });
  const itemShowDivider = item.showDivider ?? showDivider;

  return (
    <div
      className={classNames(`${prefix}-item`, {
        [`${prefix}-item-value`]: showValue,
        [`${prefix}-item-${dotType}`]: showValue,
      })}
    >
      <div className={`${prefix}-label-side`}>
        <Image
          src={dotSrc}
          alt=""
          wrapperClassName={`${prefix}-dot`}
          width={10}
          height={10}
        />
        {label ? <Text text={label} className={`${prefix}-label`} /> : null}
      </div>

      {showValue ? (
        <>
          {itemShowDivider ? (
            <Image
              src={dividerSrc}
              alt=""
              wrapperClassName={`${prefix}-divider`}
              width={62}
              height={1}
            />
          ) : null}
          <div className={`${prefix}-value-side`}>
            {showTrend ? (
              <Image
                src={trendSrc}
                alt=""
                wrapperClassName={`${prefix}-trend`}
                width={16}
                height={16}
              />
            ) : null}
            <div className={`${prefix}-value-wrap`}>
              <Text text={valueText} className={`${prefix}-value`} />
              {itemUnit ? (
                <Text text={itemUnit} className={`${prefix}-unit`} />
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

export default function TongHuanInfo(props) {
  const {
    items,
    label,
    value,
    trend,
    unit = '%',
    precision = 1,
    dotType,
    type,
    direction = 'column',
    gap = 8,
    showDivider = true,
    trendUpSrc,
    trendDownSrc,
    dotRedSrc,
    dotGreenSrc,
    lineRedSrc,
    lineGreenSrc,
    className,
    style,
    ...otherProps
  } = props;

  const resolvedItems = normalizeItems({
    items,
    label,
    value,
    trend,
    unit,
    precision,
    dotType,
    type,
  });

  if (!resolvedItems.length) {
    return null;
  }

  return (
    <div
      className={classNames(prefix, `${prefix}-${direction}`, className)}
      style={{ gap, ...style }}
      {...otherProps}
    >
      {resolvedItems.map((item, index) => (
        <TongHuanInfoItem
          key={item.key || item.label || item.type || index}
          item={item}
          unit={unit}
          precision={precision}
          showDivider={showDivider}
          trendUpSrc={trendUpSrc}
          trendDownSrc={trendDownSrc}
          dotRedSrc={dotRedSrc}
          dotGreenSrc={dotGreenSrc}
          lineRedSrc={lineRedSrc}
          lineGreenSrc={lineGreenSrc}
        />
      ))}
    </div>
  );
}
