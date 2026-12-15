import React, { useMemo } from 'react';
import classNames from 'classnames';
import { Image, Text } from '@vtx/ui';
import {
  RANK_THEME_CONFIG,
  getBarPercent,
  getRankTheme,
} from './logic';
import './index.less';

const prefix = 'co-gd-progress';

function normalizeItems(items = []) {
  return items.map((item, index) => {
    const rank = item.rank ?? index + 1;
    const theme = item.theme || getRankTheme(rank);

    return {
      ...item,
      key: item.key ?? item.id ?? rank,
      rank,
      theme,
      themeConfig: RANK_THEME_CONFIG[theme] || RANK_THEME_CONFIG.blue,
    };
  });
}

export default function GDProgress(props) {
  const {
    items = [],
    maxValue = 100,
    chartWidth = 200,
    listWidth = 164,
    rowGap = 9,
    className,
    style,
    ...otherProps
  } = props;

  const normalizedItems = useMemo(() => normalizeItems(items), [items]);

  return (
    <div
      className={classNames(prefix, className)}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-rows`} style={{ gap: rowGap }}>
        {normalizedItems.map((item) => {
          const percent = getBarPercent(item.value, maxValue);
          const valueReserve = 36;
          const barWidth = (percent / 100) * Math.max(chartWidth - valueReserve, 0);

          return (
            <div key={item.key} className={`${prefix}-row`}>
              <div
                className={`${prefix}-meta`}
                style={{ width: listWidth }}
              >
                <div className={`${prefix}-badge`}>
                  <Image
                    src={item.badgeSrc || item.themeConfig.badge}
                    alt=""
                    wrapperClassName={`${prefix}-badge-bg`}
                    width={20}
                    height={24}
                  />
                  <Text text={item.rank} className={`${prefix}-badge-text`} />
                </div>
                {item.label != null && item.label !== '' && (
                  <Text text={item.label} className={`${prefix}-label`} />
                )}
              </div>

              <div
                className={`${prefix}-bar-area`}
                style={{ width: chartWidth, marginLeft: -15 }}
              >
                <div
                  className={classNames(`${prefix}-bar`, `${prefix}-bar-${item.theme}`)}
                  style={{
                    width: `${barWidth}px`,
                    background: item.themeConfig.gradient,
                  }}
                />
                {item.value != null && item.value !== '' && (
                  <Text text={item.value} className={`${prefix}-value`} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
