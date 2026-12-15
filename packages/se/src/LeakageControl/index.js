import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import { Container, TongHuanInfo } from '@vtx/co';
import { Image, Text } from '@vtx/ui';
import { fetchLeakageControlModel } from '../service/service';
import {
  buildLeakageControlSummaryQuery,
  LEAKAGE_CONTROL_COMPARE_CARDS,
  LEAKAGE_CONTROL_COMPARE_HEIGHT,
  LEAKAGE_CONTROL_DONUT_IMAGES,
  LEAKAGE_CONTROL_HEIGHT,
  LEAKAGE_CONTROL_WIDTH,
  normalizeLeakageControlModel,
  resolveLeakageControlCompareBg,
} from './logic';
import './index.less';

const prefix = 'se-leakage-control';

function MetricBlock({ metric }) {
  return (
    <div className={`${prefix}-metric`}>
      <Image
        src={LEAKAGE_CONTROL_DONUT_IMAGES.glow}
        alt=""
        width={146}
        height={146}
        wrapperClassName={`${prefix}-metric-glow`}
      />
      <Image
        src={LEAKAGE_CONTROL_DONUT_IMAGES.outline}
        alt=""
        width={120}
        height={120}
        wrapperClassName={`${prefix}-metric-outline`}
      />
      <Image
        src={LEAKAGE_CONTROL_DONUT_IMAGES.ring}
        alt=""
        width={97}
        height={97}
        wrapperClassName={`${prefix}-metric-ring`}
      />
      <Image
        src={LEAKAGE_CONTROL_DONUT_IMAGES.core}
        alt=""
        width={125}
        height={120}
        wrapperClassName={`${prefix}-metric-core`}
      />
      <div className={`${prefix}-metric-copy`}>
        <div className={`${prefix}-metric-value-row`}>
          <Text text={metric.value} className={`${prefix}-metric-value`} />
          <Text text={metric.unit} className={`${prefix}-metric-unit`} />
        </div>
        <Text text={metric.label} className={`${prefix}-metric-label`} />
      </div>
    </div>
  );
}

function CompareCard({ item, variant }) {
  const cardConfig = LEAKAGE_CONTROL_COMPARE_CARDS[variant];
  const bg = resolveLeakageControlCompareBg(variant, item);

  return (
    <div
      className={classNames(`${prefix}-compare-card`, `${prefix}-compare-card-${variant}`)}
      style={{
        top: cardConfig.top,
        left: cardConfig.left,
        width: cardConfig.width,
      }}
    >
      <Image
        src={bg}
        alt=""
        width={cardConfig.width}
        height={LEAKAGE_CONTROL_COMPARE_HEIGHT}
        wrapperClassName={`${prefix}-compare-bg`}
      />
      <div
        className={`${prefix}-compare-inner`}
        style={{ left: cardConfig.innerLeft }}
      >
        <TongHuanInfo
          items={[item]}
          className={`${prefix}-compare-info`}
        />
      </div>
    </div>
  );
}

export default function LeakageControl(props = {}) {
  const {
    model,
    autoFetch = true,
    monthValue,
    className,
    style,
    ...otherProps
  } = props;
  const [remoteModel, setRemoteModel] = useState(null);
  const isControlled = model !== undefined;
  const shouldFetch = autoFetch && !isControlled;
  const resolvedMonthValue = monthValue ?? model?.monthValue;
  const resolvedFetchParams = useMemo(
    () => buildLeakageControlSummaryQuery({
      monthValue: resolvedMonthValue,
    }),
    [resolvedMonthValue],
  );

  useEffect(() => {
    if (!shouldFetch) {
      return undefined;
    }

    let cancelled = false;

    const loadModel = async () => {
      try {
        const data = await fetchLeakageControlModel(resolvedFetchParams);
        if (!cancelled) {
          setRemoteModel(data);
        }
      } catch {
        if (!cancelled) {
          setRemoteModel(null);
        }
      }
    };

    loadModel();

    return () => {
      cancelled = true;
    };
  }, [resolvedMonthValue, shouldFetch]);

  const resolvedModel = useMemo(
    () => normalizeLeakageControlModel(
      isControlled
        ? (model || {})
        : {
          ...(remoteModel || {}),
          monthValue: resolvedMonthValue,
        },
    ),
    [isControlled, model, remoteModel, resolvedMonthValue],
  );

  return (
    <Container
      className={classNames(prefix, className)}
      title={resolvedModel.title}
      bodyClassName={`${prefix}-body`}
      style={{
        width: LEAKAGE_CONTROL_WIDTH,
        height: LEAKAGE_CONTROL_HEIGHT,
        ...style,
      }}
      {...otherProps}
    >
      <MetricBlock metric={resolvedModel.metric} />
      <CompareCard item={resolvedModel.compares[0]} variant="huanbi" />
      <CompareCard item={resolvedModel.compares[1]} variant="tongbi" />
    </Container>
  );
}
