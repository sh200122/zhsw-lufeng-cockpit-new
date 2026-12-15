import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import { Container, FactorCircleWave, TongHuanInfo } from '@vtx/co';
import { Text } from '@vtx/ui';
import { fetchBusinessPerformanceBenefitStatistics } from '../service/service';
import { normalizeBusinessPerformanceModel, isBusinessPerformancePlaceholder, isBusinessPerformanceCompareDown } from './logic';
import './index.less';

const prefix = 'se-business-performance';

function CompareInfo({ compare, className }) {
  if (!isBusinessPerformancePlaceholder(compare.value)) {
    return (
      <TongHuanInfo
        items={[compare]}
        showDivider={false}
        className={className}
      />
    );
  }

  return (
    <div className={`${prefix}-compare-empty`}>
      <TongHuanInfo
        items={[
          {
            label: compare.label,
            type: compare.type,
            dotType: compare.dotType,
          },
        ]}
        showDivider={false}
        className={className}
      />
      <div className={`${prefix}-compare-placeholder-side`}>
        <Text text={compare.value} className={`${prefix}-compare-placeholder`} />
        <Text text={compare.unit || '%'} className={`${prefix}-compare-placeholder-unit`} />
      </div>
    </div>
  );
}
function StabilityInfo({ stability }) {
  return (
    <div className={`${prefix}-stability`}>
      <div className={`${prefix}-stability-bg`} aria-hidden />
      <div className={`${prefix}-stability-content`}>
        <Text text={stability.prefix} className={`${prefix}-stability-prefix`} />
        <Text text={stability.value} className={`${prefix}-stability-value`} />
        <Text text={stability.unit} className={`${prefix}-stability-unit`} />
      </div>
    </div>
  );
}

export default function BusinessPerformance(props) {
  const {
    model,
    requestParams,
    requestDisabled = false,
    className,
    style,
    ...otherProps
  } = props;
  const [remoteModel, setRemoteModel] = useState();

  useEffect(() => {
    if (model !== undefined || requestDisabled) {
      return undefined;
    }

    let cancelled = false;

    async function loadData() {
      let nextModel;

      try {
        nextModel = await fetchBusinessPerformanceBenefitStatistics(requestParams);
      } catch {
        nextModel = undefined;
      }

      if (cancelled) {
        return;
      }

      setRemoteModel(nextModel);
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [model, requestDisabled, requestParams]);

  const viewModel = useMemo(
    () => normalizeBusinessPerformanceModel(model ?? remoteModel),
    [model, remoteModel],
  );

  return (
    <Container
      className={classNames(prefix, className)}
      title={viewModel.title}
      style={style}
      {...otherProps}
    >
      <div className={`${prefix}-content`}>
        <div className={`${prefix}-metrics`}>
          {viewModel.metrics.map((metric) => (
            <div key={metric.key || metric.label} className={`${prefix}-metric-item`}>
              <FactorCircleWave
                label={metric.label}
                value={metric.value}
                unit={metric.unit}
                icon={metric.icon}
                theme="blue"
                showLabelBg
                circleSize={64}
                iconSize={42}
              />
            </div>
          ))}
        </div>

        <div className={`${prefix}-footer`}>
          <div
            className={classNames(`${prefix}-compare`, {
              [`${prefix}-compare-green`]: isBusinessPerformanceCompareDown(viewModel.compare),
            })}
          >
            <div className={`${prefix}-compare-bg`} aria-hidden />
            <div className={`${prefix}-compare-inner`}>
              <CompareInfo
                compare={viewModel.compare}
                className={`${prefix}-compare-info`}
              />
            </div>
          </div>
          <StabilityInfo stability={viewModel.stability} />
        </div>
      </div>
    </Container>
  );
}
