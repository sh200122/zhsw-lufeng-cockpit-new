import React, { useEffect, useMemo, useState } from 'react';
import { BarChart, Container, MyEmpty, RealTimeMonitoring as CoRealTimeMonitoring } from '@vtx/co';
import { Image, Text } from '@vtx/ui';
import { fetchRealtimeMonitoringData } from '../service/service';
import {
  REALTIME_MONITORING_CHART_LEGEND,
  REALTIME_MONITORING_DEFAULT_VIEW_MODEL,
  formatRealtimeMonitoringAxisLabel,
  hasRealtimeMonitoringChartData,
} from './logic';
import deviceImage from './assets/device.png';
import './index.less';

const prefix = 'se-realtime-monitoring';

export default function RealtimeMonitoring(props = {}) {
  const {
    monitorItems,
    chartData,
    turbidityData,
    facilityId,
    requestDisabled = false,
    chartLegend = REALTIME_MONITORING_CHART_LEGEND,
    yAxisMin = 0,
    yAxisMax,
    rightYAxisMin = 0,
    rightYAxisMax,
    className = '',
    style,
  } = props;
  const [viewModel, setViewModel] = useState(REALTIME_MONITORING_DEFAULT_VIEW_MODEL);

  useEffect(() => {
    if (monitorItems && chartData && turbidityData) {
      return undefined;
    }

    if (requestDisabled) {
      return undefined;
    }

    let cancelled = false;
    fetchRealtimeMonitoringData({
      ...(facilityId ? { facilityId } : null),
    })
      .then((data) => {
        if (!cancelled && data) {
          setViewModel(data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setViewModel(REALTIME_MONITORING_DEFAULT_VIEW_MODEL);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [chartData, facilityId, monitorItems, requestDisabled, turbidityData]);

  const resolvedMonitorItems = monitorItems || viewModel.monitorItems;
  const resolvedChartData = chartData || viewModel.chartData;
  const resolvedTurbidityData = turbidityData || viewModel.turbidityData;

  const resolvedChartLegend = useMemo(() => REALTIME_MONITORING_CHART_LEGEND.map((defaultLegend, index) => {
    const customLegend = Array.isArray(chartLegend) ? chartLegend[index] : undefined;
    return customLegend && typeof customLegend === 'object'
      ? { ...defaultLegend, ...customLegend }
      : defaultLegend;
  }), [chartLegend]);
  const [barLegend, turbidityLegend] = resolvedChartLegend;
  const showChart = hasRealtimeMonitoringChartData(resolvedChartData, resolvedTurbidityData);

  return (
    <div className={`${prefix} ${className}`.trim()} style={style}>
      <Container
        className={`${prefix}-container`}
        bodyClassName={`${prefix}-body`}
        title="实时监测"
      >
        <Image
          src={deviceImage}
          wrapperClassName={`${prefix}-device`}
          width={209}
          height={109}
          alt="实时监测设备"
        />
        <CoRealTimeMonitoring className={`${prefix}-stats`} items={resolvedMonitorItems} gap={12} />

        <div className={`${prefix}-chart-panel`}>
          <div className={`${prefix}-chart-title`}>
            <Text text="水质-加药量分析" className={`${prefix}-chart-title-text`} />
          </div>
          <div className={`${prefix}-chart-header`}>
            <Text text="m³" className={`${prefix}-chart-unit`} />
            <div className={`${prefix}-chart-legend`}>
              {resolvedChartLegend.map((item) => (
                <div className={`${prefix}-chart-legend-item`} key={item.key}>
                  <span
                    className={`${prefix}-chart-legend-icon ${prefix}-chart-legend-icon-${item.type || 'line'}`}
                    style={{ backgroundColor: item.color }}
                  />
                  <Text text={item.name} className={`${prefix}-chart-legend-text`} />
                </div>
              ))}
            </div>
            <Text text="NTU" className={`${prefix}-chart-unit ${prefix}-chart-unit-right`} />
          </div>
          {showChart ? (
            <BarChart
              className={`${prefix}-chart`}
              data={resolvedChartData}
              legend={[barLegend.name, turbidityLegend.name]}
              unit="m³"
              rightUnit="NTU"
              yAxisMin={yAxisMin}
              yAxisMax={yAxisMax}
              rightYAxisMin={rightYAxisMin}
              rightYAxisMax={rightYAxisMax}
              splitNumber={4}
              color={[barLegend.color]}
              lines={[
                { name: turbidityLegend.name, data: resolvedTurbidityData, color: turbidityLegend.color, useRightYAxis: true },
              ]}
              containLabel={false}
              gridLeft={26}
              gridRight={32}
              gridTop={6}
              gridBottom={20}
              barWidth={10}
              showLegend={false}
              xAxisLabelFormatter={formatRealtimeMonitoringAxisLabel}
            />
          ) : (
            <MyEmpty type="charts" className={`${prefix}-chart-empty`} />
          )}
        </div>
      </Container>
    </div>
  );
}
