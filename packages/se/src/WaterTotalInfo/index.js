import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import { Container, FactorCircularSpace, FactorDial } from '@vtx/co';
import { Image } from '@vtx/ui';
import { fetchWaterTotalInfoItems } from '../service/service';
import { normalizeWaterTotalInfoItems } from './logic';
import waterBadge from './assets/waterBadge.png';
import waterCube from './assets/waterCube.png';
import waterDrops from './assets/waterDrops.png';
import waterFloor from './assets/waterFloor.png';
import './index.less';

const prefix = 'se-water-total-info';

function renderDialLabel(label) {
  if (label !== '本月0吨用水') {
    return label;
  }

  return (
    <>
      本月
      <span className={`${prefix}-label-number`}>0</span>
      吨用水
    </>
  );
}

export default function WaterTotalInfo(props = {}) {
  const {
    items,
    analysisMonth,
    backgroundSrc,
    className,
    style,
    onMetricClick,
    clickableMetricKeys = [],
  } = props;

  const [remoteItems, setRemoteItems] = useState();

  useEffect(() => {
    if (items !== undefined) {
      return undefined;
    }

    let cancelled = false;

    async function loadData() {
      let nextItems;

      try {
        nextItems = await fetchWaterTotalInfoItems({ analysisMonth });
      } catch {
        nextItems = undefined;
      }

      if (cancelled) {
        return;
      }

      setRemoteItems(nextItems);
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [analysisMonth, items]);

  const metrics = useMemo(
    () => normalizeWaterTotalInfoItems(items === undefined ? remoteItems : items),
    [items, remoteItems],
  );

  return (
    <section className={classNames(prefix, className)} style={style}>
      <Container title="异常用水户统计" className={`${prefix}-title-bar`} />
      <Image
        src={backgroundSrc || waterFloor}
        wrapperClassName={`${prefix}-floor`}
        width={702}
        height={80}
        alt=""
      />
      <Image
        src={waterDrops}
        wrapperClassName={`${prefix}-drops`}
        width={288}
        height={144}
        alt=""
      />
      <div className={`${prefix}-cube-wrap`}>
        <Image
          src={waterCube}
          wrapperClassName={`${prefix}-cube`}
          width={190}
          height={140}
          alt=""
        />
        <Image
          src={waterBadge}
          wrapperClassName={`${prefix}-cube-badge`}
          width={72}
          height={72}
          alt=""
        />
      </div>
      <div className={`${prefix}-metrics`}>
        {metrics.map((item) => {
          const isClickable =
            onMetricClick && clickableMetricKeys.includes(item.key);

          const metricClassName = classNames(
            `${prefix}-metric`,
            isClickable && `${prefix}-metric-clickable`,
          );

          if (item.type === 'dial') {
            return (
              <FactorDial
                key={item.key}
                label={renderDialLabel(item.label)}
                value={item.value}
                unit={item.unit}
                dialValue={item.dialValue}
                percent={item.percent}
                tip={item.tip}
                showTip={item.showTip}
                tipDom={item.tipDom}
                helpTipSrc={item.helpTipSrc}
                gridScaleSrc={item.gridScaleSrc}
                arcTrackSrc={item.arcTrackSrc}
                arcProgressSrc={item.arcProgressSrc}
                pointerSrc={item.pointerSrc}
                onClick={
                  isClickable ? () => onMetricClick(item) : undefined
                }
                role={isClickable ? 'button' : undefined}
                tabIndex={isClickable ? 0 : undefined}
                onKeyDown={
                  isClickable
                    ? (event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          onMetricClick(item);
                        }
                      }
                    : undefined
                }
                className={classNames(
                  metricClassName,
                  `${prefix}-metric-dial`,
                  `${prefix}-metric-${item.key}`,
                )}
              />
            );
          }

          return (
            <FactorCircularSpace
              key={item.key}
              label={item.label}
              value={item.value}
              unit={item.unit}
              theme={item.theme}
              tip={item.tip}
              showTip={item.showTip}
              tipDom={item.tipDom}
              helpTipSrc={item.helpTipSrc}
              circularSpaceSrc={item.circularSpaceSrc}
              onClick={
                isClickable ? () => onMetricClick(item) : undefined
              }
              role={isClickable ? 'button' : undefined}
              tabIndex={isClickable ? 0 : undefined}
              onKeyDown={
                isClickable
                  ? (event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        onMetricClick(item);
                      }
                    }
                  : undefined
              }
              className={classNames(
                metricClassName,
                `${prefix}-metric-circular`,
                `${prefix}-metric-${item.key}`,
              )}
            />
          );
        })}
      </div>
    </section>
  );
}
